--[[
	Gera o terreno (relevo real) e os predios de Sao Paulo a partir dos dados em Mapa/.

	Para gerar uma vez no Studio e salvar junto com o place (recomendado),
	cole na barra de comandos (View > Command Bar):

	    require(game.ReplicatedStorage.SaoPaulo.Gerador).gerarTudo()

	Depois salve o place. Se o mapa nao tiver sido salvo, o servidor gera ao iniciar.
]]
local Gerador = {}

local pasta = script.Parent
local Info = require(pasta.Mapa.Info)

local RES = 4 -- resolucao dos voxels do Terrain
local CHUNK = 64 -- voxels por lado em cada bloco escrito
local FUNDO = -16 -- y do fundo do mundo

local COLS, LINHAS, CEL = Info.colunas, Info.linhas, Info.celula
local LARGURA, ALTURA = COLS * CEL, LINHAS * CEL
-- canto noroeste, alinhado na grade de voxels
local OX = -RES * math.floor(LARGURA / 2 / RES)
local OZ = -RES * math.floor(ALTURA / 2 / RES)

local MATERIAIS = {
	C = Enum.Material.Asphalt,
	F = Enum.Material.LeafyGrass,
	G = Enum.Material.Grass,
	T = Enum.Material.Ground,
	R = Enum.Material.Rock,
	A = Enum.Material.Water,
}

local alturas, letras = nil, nil

local function definirProgresso(texto, fracao)
	pasta:SetAttribute("Status", texto)
	pasta:SetAttribute("Progresso", fracao)
end

function Gerador.carregar()
	if alturas then return end
	local B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
	local valor = {}
	for i = 1, #B64 do valor[string.byte(B64, i)] = i - 1 end

	alturas, letras = table.create(COLS * LINHAS, 0), table.create(COLS * LINHAS, "G")
	for p = 1, Info.partes do
		local dados = require(pasta.Mapa["Parte" .. p])
		for k, s in ipairs(dados.linhas) do
			local base = (dados.inicio + k - 2) * COLS
			for c = 1, COLS do
				local i = (c - 1) * 3 + 1
				local a, b, m = string.byte(s, i, i + 2)
				alturas[base + c] = (valor[a] * 64 + valor[b]) / 10
				letras[base + c] = string.char(m)
			end
		end
	end
end

local function celula(c, l)
	c = math.clamp(c, 1, COLS)
	l = math.clamp(l, 1, LINHAS)
	return (l - 1) * COLS + c
end

-- altura (y) do chao em qualquer ponto x,z do mundo (interpolacao bilinear)
function Gerador.alturaEm(x, z)
	local gx = (x - OX) / CEL + 0.5
	local gz = (z - OZ) / CEL + 0.5
	local c0, l0 = math.floor(gx), math.floor(gz)
	local fx, fz = gx - c0, gz - l0
	local h00 = alturas[celula(c0, l0)]
	local h10 = alturas[celula(c0 + 1, l0)]
	local h01 = alturas[celula(c0, l0 + 1)]
	local h11 = alturas[celula(c0 + 1, l0 + 1)]
	return (h00 * (1 - fx) + h10 * fx) * (1 - fz) + (h01 * (1 - fx) + h11 * fx) * fz
end

function Gerador.letraEm(x, z)
	local c = math.floor((x - OX) / CEL) + 1
	local l = math.floor((z - OZ) / CEL) + 1
	return letras[celula(c, l)]
end

-- converte latitude/longitude reais para posicao no mundo
function Gerador.posicao(lat, lon)
	local mLat = 111320
	local mLon = 111320 * math.cos(math.rad((Info.latNorte + Info.latSul) / 2))
	local x = OX + (lon - Info.lonOeste) * mLon / Info.metrosPorStud
	local z = OZ + (Info.latNorte - lat) * mLat / Info.metrosPorStud
	return Vector3.new(x, Gerador.alturaEm(x, z), z)
end

-- esquina mais proxima (as ruas ficam nas bordas das celulas, entre os predios)
function Gerador.esquina(pos)
	local x = OX + math.floor((pos.X - OX) / CEL + 0.5) * CEL
	local z = OZ + math.floor((pos.Z - OZ) / CEL + 0.5) * CEL
	return Vector3.new(x, Gerador.alturaEm(x, z), z)
end

local function inclinacao(x, z)
	local d = CEL / 2
	return math.max(
		math.abs(Gerador.alturaEm(x + d, z) - Gerador.alturaEm(x - d, z)),
		math.abs(Gerador.alturaEm(x, z + d) - Gerador.alturaEm(x, z - d))
	)
end

function Gerador.gerarTerreno()
	Gerador.carregar()
	local terreno = workspace.Terrain
	terreno:Clear()
	terreno.WaterWaveSize = 0.05
	terreno.WaterColor = Color3.fromRGB(60, 90, 80)

	local nX = math.ceil(LARGURA / RES)
	local nZ = math.ceil(ALTURA / RES)
	local blocosX, blocosZ = math.ceil(nX / CHUNK), math.ceil(nZ / CHUNK)
	local total, feitos = blocosX * blocosZ, 0

	for bz = 0, blocosZ - 1 do
		for bx = 0, blocosX - 1 do
			local x0 = OX + bx * CHUNK * RES
			local z0 = OZ + bz * CHUNK * RES
			local nx = math.min(CHUNK, nX - bx * CHUNK)
			local nz = math.min(CHUNK, nZ - bz * CHUNK)

			local chao, superficie, mats = {}, {}, {}
			local minimo, maximo = math.huge, -math.huge
			for ix = 1, nx do
				chao[ix], superficie[ix], mats[ix] = {}, {}, {}
				for iz = 1, nz do
					local x = x0 + (ix - 0.5) * RES
					local z = z0 + (iz - 0.5) * RES
					local h = Gerador.alturaEm(x, z)
					local letra = Gerador.letraEm(x, z)
					if letra == "A" then
						chao[ix][iz] = h - 4
						superficie[ix][iz] = h
						mats[ix][iz] = Enum.Material.Mud
					else
						chao[ix][iz] = h
						superficie[ix][iz] = nil
						local m = MATERIAIS[letra]
						if inclinacao(x, z) > 9 then m = Enum.Material.Rock end
						mats[ix][iz] = m
					end
					minimo = math.min(minimo, chao[ix][iz])
					maximo = math.max(maximo, h)
				end
			end

			local yBaixo = math.floor(minimo / RES) * RES - RES
			local yAlto = math.ceil(maximo / RES) * RES + RES
			if yBaixo > FUNDO then
				terreno:FillBlock(
					CFrame.new(x0 + nx * RES / 2, (FUNDO + yBaixo) / 2, z0 + nz * RES / 2),
					Vector3.new(nx * RES, yBaixo - FUNDO, nz * RES),
					Enum.Material.Rock
				)
			end

			local ny = (yAlto - yBaixo) / RES
			local M, O = table.create(nx), table.create(nx)
			for ix = 1, nx do
				local mx, ox = table.create(ny), table.create(ny)
				for iy = 1, ny do
					local yb = yBaixo + (iy - 1) * RES
					local my, oy = table.create(nz), table.create(nz)
					for iz = 1, nz do
						local ocupacao = (chao[ix][iz] - yb) / RES
						if ocupacao > 0 then
							my[iz] = mats[ix][iz]
							oy[iz] = math.min(ocupacao, 1)
						else
							local agua = superficie[ix][iz]
							if agua and yb < agua then
								my[iz] = Enum.Material.Water
								oy[iz] = math.min((agua - yb) / RES, 1)
							else
								my[iz] = Enum.Material.Air
								oy[iz] = 0
							end
						end
					end
					mx[iy], ox[iy] = my, oy
				end
				M[ix], O[ix] = mx, ox
			end
			local regiao = Region3.new(
				Vector3.new(x0, yBaixo, z0),
				Vector3.new(x0 + nx * RES, yAlto, z0 + nz * RES)
			)
			terreno:WriteVoxels(regiao, RES, M, O)

			feitos += 1
			if feitos % 4 == 0 then
				definirProgresso("Gerando relevo", feitos / total * 0.8)
				task.wait()
			end
		end
	end
end

function Gerador.gerarPredios()
	Gerador.carregar()
	local antiga = workspace:FindFirstChild("Predios")
	if antiga then antiga:Destroy() end
	local pastaPredios = Instance.new("Folder")
	pastaPredios.Name = "Predios"

	local rnd = Random.new(11)
	local centros = {
		{ p = Gerador.posicao(-23.5614, -46.6559), forca = 70, raio = 500 }, -- Paulista
		{ p = Gerador.posicao(-23.5470, -46.6360), forca = 55, raio = 400 }, -- Centro
		{ p = Gerador.posicao(-23.5930, -46.6880), forca = 50, raio = 450 }, -- Faria Lima / Berrini
		{ p = Gerador.posicao(-23.6080, -46.6950), forca = 45, raio = 350 },
	}
	local cores = {
		Color3.fromRGB(190, 185, 175), Color3.fromRGB(160, 160, 165), Color3.fromRGB(210, 200, 180),
		Color3.fromRGB(130, 140, 150), Color3.fromRGB(225, 220, 210), Color3.fromRGB(170, 120, 100),
	}

	local total = LINHAS * COLS
	for l = 1, LINHAS do
		for c = 1, COLS do
			local i = (l - 1) * COLS + c
			if letras[i] == "C" and rnd:NextNumber() > 0.2 then
				local x = OX + (c - 0.5) * CEL
				local z = OZ + (l - 0.5) * CEL
				local lado = rnd:NextNumber(9, 13)
				local fundo = math.huge
				for _, d in ipairs({ { -1, -1 }, { 1, -1 }, { -1, 1 }, { 1, 1 } }) do
					fundo = math.min(fundo, Gerador.alturaEm(x + d[1] * lado / 2, z + d[2] * lado / 2))
				end
				if inclinacao(x, z) < 9 then
					local altura = rnd:NextNumber(3, 10)
					for _, centro in ipairs(centros) do
						local dist = (Vector3.new(x, 0, z) - Vector3.new(centro.p.X, 0, centro.p.Z)).Magnitude
						altura += centro.forca * math.exp(-dist / centro.raio) * rnd:NextNumber(0.4, 1.2)
					end
					local predio = Instance.new("Part")
					predio.Anchored = true
					predio.Size = Vector3.new(lado, altura + 2, lado * rnd:NextNumber(0.8, 1.2))
					predio.CFrame = CFrame.new(x, fundo - 2 + predio.Size.Y / 2, z)
					predio.Color = cores[rnd:NextInteger(1, #cores)]
					predio.Material = altura > 25 and Enum.Material.Glass or Enum.Material.Concrete
					predio.TopSurface = Enum.SurfaceType.Smooth
					predio.Parent = pastaPredios
				end
			end
		end
		if l % 10 == 0 then
			definirProgresso("Construindo prédios", 0.8 + l / LINHAS * 0.2)
			task.wait()
		end
	end
	pastaPredios.Parent = workspace
end

function Gerador.gerarTudo()
	local inicio = os.clock()
	Gerador.gerarTerreno()
	Gerador.gerarPredios()
	workspace:SetAttribute("SaoPauloGerado", true)
	definirProgresso("Pronto", 1)
	print(("Sao Paulo gerada em %.1f s"):format(os.clock() - inicio))
end

return Gerador
