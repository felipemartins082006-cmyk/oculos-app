-- Carro arcade: o VehicleSeat le acelerador/direcao e o script controla a velocidade.
local RunService = game:GetService("RunService")

local Carro = {}

local VEL_MAX = 110 -- studs/s para frente
local VEL_RE = 35
local ACELERACAO = 45
local FREIO = 120
local GIRO = 2.2 -- rad/s

local CORES = {
	Color3.fromRGB(200, 30, 30), Color3.fromRGB(240, 240, 240), Color3.fromRGB(20, 20, 25),
	Color3.fromRGB(30, 80, 190), Color3.fromRGB(240, 200, 30), Color3.fromRGB(110, 110, 115),
}

local function soldar(a, b)
	local w = Instance.new("WeldConstraint")
	w.Part0, w.Part1 = a, b
	w.Parent = a
end

local function peca(modelo, chassi, nome, tamanho, offset, cor, material)
	local p = Instance.new("Part")
	p.Name = nome
	p.Size = tamanho
	p.CFrame = chassi.CFrame * offset
	p.Color = cor
	p.Material = material or Enum.Material.SmoothPlastic
	p.CanCollide = false
	p.Massless = true
	p.Parent = modelo
	soldar(chassi, p)
	return p
end

function Carro.criar(cframe)
	local modelo = Instance.new("Model")
	modelo.Name = "Carro"
	local cor = CORES[math.random(1, #CORES)]

	local chassi = Instance.new("Part")
	chassi.Name = "Chassi"
	chassi.Size = Vector3.new(7, 2, 13)
	chassi.CFrame = cframe
	chassi.Color = cor
	chassi.CustomPhysicalProperties = PhysicalProperties.new(0.7, 0, 0, 100, 1)
	chassi.Parent = modelo
	modelo.PrimaryPart = chassi

	peca(modelo, chassi, "Cabine", Vector3.new(6.4, 2.6, 6), CFrame.new(0, 2.3, 0.8), Color3.fromRGB(150, 200, 230), Enum.Material.Glass).Transparency = 0.5
	peca(modelo, chassi, "Capo", Vector3.new(7, 0.6, 4), CFrame.new(0, 1.3, -4.5), cor)
	peca(modelo, chassi, "FarolE", Vector3.new(1.4, 0.6, 0.2), CFrame.new(-2.5, 0.3, -6.55), Color3.fromRGB(255, 250, 220), Enum.Material.Neon)
	peca(modelo, chassi, "FarolD", Vector3.new(1.4, 0.6, 0.2), CFrame.new(2.5, 0.3, -6.55), Color3.fromRGB(255, 250, 220), Enum.Material.Neon)
	peca(modelo, chassi, "LanternaE", Vector3.new(1.4, 0.6, 0.2), CFrame.new(-2.5, 0.3, 6.55), Color3.fromRGB(200, 0, 0), Enum.Material.Neon)
	peca(modelo, chassi, "LanternaD", Vector3.new(1.4, 0.6, 0.2), CFrame.new(2.5, 0.3, 6.55), Color3.fromRGB(200, 0, 0), Enum.Material.Neon)
	for _, pos in ipairs({ { -3.6, -4 }, { 3.6, -4 }, { -3.6, 4 }, { 3.6, 4 } }) do
		local roda = peca(modelo, chassi, "Roda", Vector3.new(1.2, 3, 3), CFrame.new(pos[1], 0.5, pos[2]), Color3.fromRGB(25, 25, 25))
		roda.Shape = Enum.PartType.Cylinder
	end

	local banco = Instance.new("VehicleSeat")
	banco.Name = "Banco"
	banco.Size = Vector3.new(2, 1, 2)
	banco.CFrame = chassi.CFrame * CFrame.new(0, 1.5, 1.2)
	banco.Transparency = 1
	banco.Massless = true
	banco.MaxSpeed = 0
	banco.Torque = 0
	banco.Parent = modelo
	soldar(chassi, banco)

	modelo.Parent = workspace
	chassi:SetNetworkOwner(nil)

	local velocidade = 0
	local virado = 0
	local params = RaycastParams.new()
	params.FilterDescendantsInstances = { modelo }
	params.FilterType = Enum.RaycastFilterType.Exclude

	local conexao
	conexao = RunService.Heartbeat:Connect(function(dt)
		if not chassi.Parent then
			conexao:Disconnect()
			return
		end
		local acel = banco.ThrottleFloat
		local alvo = acel > 0 and acel * VEL_MAX or acel * VEL_RE
		local taxa = (alvo == 0 or math.sign(alvo) ~= math.sign(velocidade)) and FREIO or ACELERACAO
		if acel == 0 then taxa = 30 end
		velocidade += math.clamp(alvo - velocidade, -taxa * dt, taxa * dt)

		local cf = chassi.CFrame
		local noChao = workspace:Raycast(cf.Position, -cf.UpVector * 3, params) ~= nil
		if noChao then
			local frente = Vector3.new(cf.LookVector.X, 0, cf.LookVector.Z)
			if frente.Magnitude > 0.1 then
				frente = frente.Unit
				local v = chassi.AssemblyLinearVelocity
				chassi.AssemblyLinearVelocity = frente * velocidade + Vector3.new(0, math.min(v.Y, 30), 0)
			end
			local giro = -banco.SteerFloat * GIRO * math.clamp(velocidade / 25, -1, 1)
			local av = chassi.AssemblyAngularVelocity
			chassi.AssemblyAngularVelocity = Vector3.new(av.X * 0.8, giro, av.Z * 0.8)
		else
			velocidade *= 0.995
		end

		-- desvira o carro se ficar de cabeca para baixo
		if cf.UpVector.Y < 0.3 then
			virado += dt
			if virado > 2 then
				virado = 0
				velocidade = 0
				local _, ry = cf:ToOrientation()
				modelo:PivotTo(CFrame.new(cf.Position + Vector3.new(0, 6, 0)) * CFrame.Angles(0, ry, 0))
				chassi.AssemblyLinearVelocity = Vector3.zero
				chassi.AssemblyAngularVelocity = Vector3.zero
			end
		else
			virado = 0
		end
	end)

	return modelo, banco
end

return Carro
