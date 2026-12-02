-- Interface: tela de carregamento, botao de carro (tecla E) e teleporte.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")

local SP = ReplicatedStorage:WaitForChild("SaoPaulo")
local Locais = require(SP:WaitForChild("Locais"))
local jogador = Players.LocalPlayer

local tela = Instance.new("ScreenGui")
tela.Name = "SaoPauloUI"
tela.ResetOnSpawn = false
tela.Parent = jogador:WaitForChild("PlayerGui")

local function botao(pai, texto, ordem)
	local b = Instance.new("TextButton")
	b.Size = UDim2.new(1, 0, 0, 30)
	b.LayoutOrder = ordem
	b.BackgroundColor3 = Color3.fromRGB(30, 30, 35)
	b.BackgroundTransparency = 0.2
	b.TextColor3 = Color3.new(1, 1, 1)
	b.Font = Enum.Font.GothamMedium
	b.TextSize = 14
	b.Text = texto
	Instance.new("UICorner", b).CornerRadius = UDim.new(0, 6)
	b.Parent = pai
	return b
end

-- carregamento
local carregando = Instance.new("TextLabel")
carregando.Size = UDim2.fromScale(1, 1)
carregando.BackgroundColor3 = Color3.fromRGB(15, 20, 25)
carregando.TextColor3 = Color3.new(1, 1, 1)
carregando.Font = Enum.Font.GothamBold
carregando.TextSize = 28
carregando.ZIndex = 10
carregando.Parent = tela
local function atualizar()
	local p = SP:GetAttribute("Progresso") or 0
	carregando.Text = ("São Paulo — %s... %d%%"):format(SP:GetAttribute("Status") or "Carregando", p * 100)
	carregando.Visible = p < 1
end
SP:GetAttributeChangedSignal("Progresso"):Connect(atualizar)
SP:GetAttributeChangedSignal("Status"):Connect(atualizar)
atualizar()

-- menu
local menu = Instance.new("Frame")
menu.Size = UDim2.fromOffset(220, 0)
menu.AutomaticSize = Enum.AutomaticSize.Y
menu.Position = UDim2.fromOffset(12, 80)
menu.BackgroundTransparency = 1
menu.Parent = tela
local lista = Instance.new("UIListLayout")
lista.Padding = UDim.new(0, 4)
lista.SortOrder = Enum.SortOrder.LayoutOrder
lista.Parent = menu

local function pedirCarro()
	SP:WaitForChild("PedirCarro"):FireServer()
end
botao(menu, "🚗 Pegar carro (E)", 0).Activated:Connect(pedirCarro)

local abrir = botao(menu, "📍 Ir para...", 1)
local destinos = Instance.new("Frame")
destinos.Size = UDim2.new(1, 0, 0, 0)
destinos.AutomaticSize = Enum.AutomaticSize.Y
destinos.BackgroundTransparency = 1
destinos.LayoutOrder = 2
destinos.Visible = false
destinos.Parent = menu
local lista2 = lista:Clone()
lista2.Parent = destinos
abrir.Activated:Connect(function() destinos.Visible = not destinos.Visible end)
for i, l in ipairs(Locais) do
	botao(destinos, l.nome, i).Activated:Connect(function()
		destinos.Visible = false
		SP:WaitForChild("Teleportar"):FireServer(i)
	end)
end

UserInputService.InputBegan:Connect(function(input, processado)
	if not processado and input.KeyCode == Enum.KeyCode.E then pedirCarro() end
end)
