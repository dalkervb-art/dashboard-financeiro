import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  PlusCircle,
  MinusCircle,
  Calendar,
  Filter,
  Download,
  Bell
} from 'lucide-react';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    receitas: 0,
    despesas: 0,
    saldo: 0,
    categorias: {}
  });
  const [loading, setLoading] = useState(true);

  // Dados de exemplo para demonstração
  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      const mockTransactions = [
        { id: 1, type: 'despesa', amount: 25.50, description: 'Almoço', category: 'Alimentação', date: '2025-08-15' },
        { id: 2, type: 'receita', amount: 3000.00, description: 'Salário', category: 'Salário', date: '2025-08-01' },
        { id: 3, type: 'despesa', amount: 150.00, description: 'Conta de luz', category: 'Casa', date: '2025-08-10' },
        { id: 4, type: 'despesa', amount: 80.00, description: 'Combustível', category: 'Transporte', date: '2025-08-12' },
        { id: 5, type: 'despesa', amount: 45.00, description: 'Cinema', category: 'Lazer', date: '2025-08-14' }
      ];

      const mockSummary = {
        receitas: 3000.00,
        despesas: 300.50,
        saldo: 2699.50,
        categorias: {
          'Alimentação': { receita: 0, despesa: 25.50 },
          'Salário': { receita: 3000.00, despesa: 0 },
          'Casa': { receita: 0, despesa: 150.00 },
          'Transporte': { receita: 0, despesa: 80.00 },
          'Lazer': { receita: 0, despesa: 45.00 }
        }
      };

      setTransactions(mockTransactions);
      setSummary(mockSummary);
      setLoading(false);
    }, 1000);
  }, []);

  // Preparar dados para gráficos
  const pieData = Object.entries(summary.categorias)
    .filter(([_, values]) => values.despesa > 0)
    .map(([name, values]) => ({
      name,
      value: values.despesa,
      percentage: ((values.despesa / summary.despesas) * 100).toFixed(1)
    }));

  const monthlyData = [
    { month: 'Jan', receitas: 2800, despesas: 2200 },
    { month: 'Fev', receitas: 3200, despesas: 2500 },
    { month: 'Mar', receitas: 2900, despesas: 2300 },
    { month: 'Abr', receitas: 3100, despesas: 2400 },
    { month: 'Mai', receitas: 3000, despesas: 2600 },
    { month: 'Jun', receitas: 3200, despesas: 2800 },
    { month: 'Jul', receitas: 3000, despesas: 2700 },
    { month: 'Ago', receitas: 3000, despesas: 300 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Financeiro</h1>
          <p className="text-gray-600">Controle suas finanças de forma inteligente</p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-green-50 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Receitas</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">
                R$ {summary.receitas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-green-600 mt-1">+12% em relação ao mês anterior</p>
            </CardContent>
          </Card>

          <Card className="bg-red-50 border-red-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-800">Despesas</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-900">
                R$ {summary.despesas.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-red-600 mt-1">-8% em relação ao mês anterior</p>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Saldo</CardTitle>
              <Wallet className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-900">
                R$ {summary.saldo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-blue-600 mt-1">Saldo disponível</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs principais */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="transactions">Transações</TabsTrigger>
            <TabsTrigger value="categories">Categorias</TabsTrigger>
            <TabsTrigger value="reports">Relatórios</TabsTrigger>
          </TabsList>

          {/* Visão Geral */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gráfico de Pizza - Gastos por Categoria */}
              <Card>
                <CardHeader>
                  <CardTitle>Gastos por Categoria</CardTitle>
                  <CardDescription>Distribuição das despesas do mês</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name} (${percentage}%)`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `R$ ${value.toFixed(2)}`} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Gráfico de Linha - Evolução Mensal */}
              <Card>
                <CardHeader>
                  <CardTitle>Evolução Mensal</CardTitle>
                  <CardDescription>Receitas vs Despesas ao longo do ano</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => `R$ ${value.toFixed(2)}`} />
                      <Line type="monotone" dataKey="receitas" stroke="#10B981" strokeWidth={2} />
                      <Line type="monotone" dataKey="despesas" stroke="#EF4444" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Transações Recentes */}
            <Card>
              <CardHeader>
                <CardTitle>Transações Recentes</CardTitle>
                <CardDescription>Últimas movimentações financeiras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        {transaction.type === 'receita' ? (
                          <PlusCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <MinusCircle className="h-5 w-5 text-red-600" />
                        )}
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-gray-500">{transaction.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${transaction.type === 'receita' ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.type === 'receita' ? '+' : '-'}R$ {transaction.amount.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transações */}
          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Todas as Transações</CardTitle>
                <CardDescription>Gerencie suas movimentações financeiras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        {transaction.type === 'receita' ? (
                          <PlusCircle className="h-6 w-6 text-green-600" />
                        ) : (
                          <MinusCircle className="h-6 w-6 text-red-600" />
                        )}
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary">{transaction.category}</Badge>
                            <span className="text-sm text-gray-500">{transaction.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-medium ${transaction.type === 'receita' ? 'text-green-600' : 'text-red-600'}`}>
                          {transaction.type === 'receita' ? '+' : '-'}R$ {transaction.amount.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500 capitalize">{transaction.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Categorias */}
          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análise por Categorias</CardTitle>
                <CardDescription>Detalhamento dos gastos e receitas por categoria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(summary.categorias).map(([category, values]) => (
                    <div key={category} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">{category}</h3>
                        <div className="flex space-x-4">
                          {values.receita > 0 && (
                            <span className="text-green-600 font-medium">
                              +R$ {values.receita.toFixed(2)}
                            </span>
                          )}
                          {values.despesa > 0 && (
                            <span className="text-red-600 font-medium">
                              -R$ {values.despesa.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                      {values.despesa > 0 && (
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full" 
                            style={{ width: `${(values.despesa / summary.despesas) * 100}%` }}
                          ></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Relatórios */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Relatórios Financeiros</CardTitle>
                <CardDescription>Análises detalhadas e insights sobre suas finanças</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">💡 Insight do Mês</h3>
                    <p className="text-blue-800 text-sm">
                      Você economizou 89% em despesas este mês! Seus gastos com alimentação 
                      representam apenas 8.5% do total de despesas.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium text-green-900 mb-2">🎯 Meta de Economia</h3>
                    <p className="text-green-800 text-sm">
                      Você está no caminho certo! Com o saldo atual, pode economizar 
                      R$ 2.699,50 este mês.
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-4">Gráfico de Barras - Comparativo Mensal</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => `R$ ${value.toFixed(2)}`} />
                      <Bar dataKey="receitas" fill="#10B981" />
                      <Bar dataKey="despesas" fill="#EF4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;

