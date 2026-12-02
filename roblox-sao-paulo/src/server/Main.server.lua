-- Script principal do servidor: gera o mapa, posiciona jogadores e cuida dos carros.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")

local SP = ReplicatedStorage:WaitForChild("SaoPaulo")
local Gerador = require(SP.Gerador)
local Locais = require(SP.Locais)
local Carro = require(script.Parent:WaitForChild("Carro"))

Players.CharacterAutoLoads = false
Lighting.ClockTime = 15
Lighting.FogEnd = 2500
Lighting.FogColor = Color3.fromRGB(200, 205, 215)

local function remoto(nome)
	local r = Instance.new("RemoteEvent")
	r.Name = nome
	r.Parent = SP
	return r
end
local PedirCarro = remoto("PedirCarro")
local Teleportar = remoto("Teleportar")

Gerador.carregar()
if not workspace:GetAttribute("SaoPauloGerado") then
	Gerador.gerarTudo()
end
SP:SetAttribute("Status", "Pronto")
SP:SetAttribute("Progresso", 1)

-- marcadores dos locais
local pastaLocais = workspace:FindFirstChild("Locais") or Instance.new("Folder")
pastaLocais.Name = "Locais"
pastaLocais:ClearAllChildren()
pastaLocais.Parent = workspace
local posicoes = {}
for i, l in ipairs(Locais) do
	local pos = Gerador.esquina(Gerador.posicao(l.lat, l.lon))
	posicoes[i] = pos
	local pilar = Instance.new("Part")
	pilar.Anchored = true
	pilar.CanCollide = false
	pilar.Material = Enum.Material.Neon
	pilar.Color = Color3.fromRGB(255, 170, 0)
	pilar.Transparency = 0.4
	pilar.Size = Vector3.new(2, 200, 2)
	pilar.Position = pos + Vector3.new(0, 100, 0)
	local placa = Instance.new("BillboardGui")
	placa.Size = UDim2.fromOffset(220, 40)
	placa.StudsOffset = Vector3.new(0, 105, 0)
	placa.AlwaysOnTop = true
	placa.MaxDistance = 3000
	local texto = Instance.new("TextLabel")
	texto.Size = UDim2.fromScale(1, 1)
	texto.BackgroundTransparency = 1
	texto.Text = l.nome
	texto.TextScaled = true
	texto.Font = Enum.Font.GothamBold
	texto.TextColor3 = Color3.new(1, 1, 1)
	texto.TextStrokeTransparency = 0
	texto.Parent = placa
	placa.Parent = pilar
	pilar.Name = l.nome
	pilar.Parent = pastaLocais
end

local params = RaycastParams.new()
params.FilterType = Enum.RaycastFilterType.Include
params.FilterDescendantsInstances = { workspace.Terrain }

local function chaoEm(x, z)
	local hit = workspace:Raycast(Vector3.new(x, 600, z), Vector3.new(0, -800, 0), params)
	return hit and hit.Position.Y or Gerador.alturaEm(x, z)
end

local function levar(personagem, pos)
	local hum = personagem:FindFirstChildOfClass("Humanoid")
	if hum then hum.Sit = false end
	task.wait()
	personagem:PivotTo(CFrame.new(pos.X, chaoEm(pos.X, pos.Z) + 5, pos.Z))
end

local carros = {}

local function iniciarJogador(jogador)
	jogador.CharacterAdded:Connect(function(personagem)
		personagem:WaitForChild("HumanoidRootPart")
		task.defer(levar, personagem, posicoes[1])
		personagem:WaitForChild("Humanoid").Died:Connect(function()
			task.wait(3)
			if jogador.Parent then jogador:LoadCharacter() end
		end)
	end)
	jogador:LoadCharacter()
end
Players.PlayerAdded:Connect(iniciarJogador)
for _, j in ipairs(Players:GetPlayers()) do task.spawn(iniciarJogador, j) end

Players.PlayerRemoving:Connect(function(jogador)
	if carros[jogador] then carros[jogador]:Destroy() end
	carros[jogador] = nil
end)

PedirCarro.OnServerEvent:Connect(function(jogador)
	local personagem = jogador.Character
	local raiz = personagem and personagem:FindFirstChild("HumanoidRootPart")
	local hum = personagem and personagem:FindFirstChildOfClass("Humanoid")
	if not raiz or not hum or hum.Health <= 0 then return end
	if carros[jogador] then carros[jogador]:Destroy() end

	local _, ry = raiz.CFrame:ToOrientation()
	local alvo = raiz.Position + raiz.CFrame.LookVector * 10
	local y = chaoEm(alvo.X, alvo.Z) + 3
	local modelo, banco = Carro.criar(CFrame.new(alvo.X, y, alvo.Z) * CFrame.Angles(0, ry, 0))
	carros[jogador] = modelo
	task.wait(0.1)
	banco:Sit(hum)
end)

Teleportar.OnServerEvent:Connect(function(jogador, indice)
	local pos = typeof(indice) == "number" and posicoes[indice]
	if pos and jogador.Character then
		if carros[jogador] then
			carros[jogador]:Destroy()
			carros[jogador] = nil
		end
		levar(jogador.Character, pos)
	end
end)
