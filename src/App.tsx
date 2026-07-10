import React, { useState, useEffect } from 'react';

// ==========================================
// CONFIGURAÇÕES INICIAIS E SIMULADOR DE DADOS
// ==========================================

const hashPassword = (password: string) => {
  return btoa(password).split('').reverse().join('');
};

const INITIAL_CATEGORIES = [
  { id: 1, name: 'Elétrica', color: '#3b82f6' },
  { id: 2, name: 'Hidráulica', color: '#06b6d4' },
  { id: 3, name: 'Ferramentas', color: '#f59e0b' },
  { id: 4, name: 'EPIs', color: '#ef4444' },
  { id: 5, name: 'Limpeza', color: '#10b981' },
  { id: 6, name: 'Escritório', color: '#8b5cf6' },
  { id: 7, name: 'Outros', color: '#6b7280' },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    code: 'EL-001',
    barcode: '7891000101',
    name: 'Fio Cobre Flexível 2.5mm',
    category: 'Elétrica',
    brand: 'Sil',
    unit: 'Metro',
    location: 'Prateleira A1',
    minStock: 50,
    maxStock: 500,
    currentQty: 120,
    unitCost: 3.5,
    sellingPrice: 7.9,
    supplier: 'EletroMundo Ltda',
    notes: 'Fio flexível antichama para instalações residenciais',
  },
  {
    id: 2,
    code: 'HD-002',
    barcode: '7891000102',
    name: 'Tubo PVC Soldável 25mm',
    category: 'Hidráulica',
    brand: 'Tigre',
    unit: 'Barra',
    location: 'Prateleira B3',
    minStock: 20,
    maxStock: 200,
    currentQty: 4,
    unitCost: 12.0,
    sellingPrice: 24.9,
    supplier: 'Distribuidora Tigre S/A',
    notes: 'Barra de 3 metros para água fria',
  },
  {
    id: 3,
    code: 'FE-003',
    barcode: '7891000103',
    name: 'Furadeira de Impacto 700W',
    category: 'Ferramentas',
    brand: 'Bosch',
    unit: 'Unidade',
    location: 'Armário C2',
    minStock: 2,
    maxStock: 10,
    currentQty: 5,
    unitCost: 180.0,
    sellingPrice: 349.0,
    supplier: 'Bosch Brasil',
    notes: 'Acompanha maleta e chaves de mandril',
  },
  {
    id: 4,
    code: 'EP-004',
    barcode: '7891000104',
    name: 'Capacete de Segurança Classe B',
    category: 'EPIs',
    brand: 'MSA',
    unit: 'Unidade',
    location: 'Gaiola D1',
    minStock: 15,
    maxStock: 100,
    currentQty: 18,
    unitCost: 25.0,
    sellingPrice: 49.9,
    supplier: 'EquipaSeg Distribuidora',
    notes: 'Com suspensão e jugular de tecido',
  },
];

const INITIAL_SUPPLIERS = [
  {
    id: 1,
    name: 'EletroMundo Ltda',
    cnpj: '12.345.678/0001-99',
    phone: '(11) 98765-4321',
    email: 'comercial@eletromundo.com.br',
    address: 'Av. Industrial, 1000 - São Paulo/SP',
    contact: 'Carlos Eletro',
  },
  {
    id: 2,
    name: 'Distribuidora Tigre S/A',
    cnpj: '98.765.432/0001-11',
    phone: '(47) 3451-2000',
    email: 'vendas@tigre.com',
    address: 'Rua das Palmeiras, 45 - Joinville/SC',
    contact: 'Juliana Souza',
  },
  {
    id: 3,
    name: 'Bosch Brasil',
    cnpj: '45.678.901/0001-22',
    phone: '(19) 2103-1000',
    email: 'suporte@bosch.com.br',
    address: 'Rodovia Anhanguera, Km 98 - Campinas/SP',
    contact: 'Felipe Ferramentas',
  },
  {
    id: 4,
    name: 'EquipaSeg Distribuidora',
    cnpj: '23.456.789/0001-88',
    phone: '(21) 3344-5566',
    email: 'contato@equipaseg.com',
    address: 'Rua do Catete, 120 - Rio de Janeiro/RJ',
    contact: 'Marta EPIs',
  },
];

const INITIAL_LOGS = [
  {
    id: 1,
    timestamp: '2026-07-10T10:15:30Z',
    username: 'admin',
    action: 'LOGIN',
    details: 'Usuário realizou login no sistema.',
  },
  {
    id: 2,
    timestamp: '2026-07-10T11:00:15Z',
    username: 'admin',
    action: 'CADASTRO_PRODUTO',
    details: 'Produto Furadeira de Impacto cadastrado com sucesso.',
  },
  {
    id: 3,
    timestamp: '2026-07-10T14:32:00Z',
    username: 'almoxarife',
    action: 'LOGIN',
    details: 'Almoxarife iniciou sessão de monitoramento.',
  },
];

export default function App() {
  // Controle de Sessão e Usuários
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [users, setUsers] = useState([
    {
      id: 1,
      username: 'famop',
      name: 'Administrador Geral',
      role: 'Administrador',
      passwordHash: hashPassword('hde123'),
    },
    {
      id: 2,
      username: 'almoxarife',
      name: 'João Almoxarife',
      role: 'Almoxarife',
      passwordHash: hashPassword('senha123'),
    },
  ]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Estado para armazenar o produto ativo selecionado em fluxos de movimentação
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  // Estado do Banco de Dados
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // Estado das Telas e UI
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState({
    category: 'Todos',
    brand: 'Todos',
    location: 'Todos',
  });

  // Utilitário de Toast Customizado
  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'success',
  });

  const triggerToast = (message: string, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  // Modais Operacionais
  const [entradaModal, setEntradaModal] = useState(false);
  const [saidaModal, setSaidaModal] = useState(false);
  const [transferenciaModal, setTransferenciaModal] = useState(false);
  const [inventarioModal, setInventarioModal] = useState(false);
  const [backupModal, setBackupModal] = useState(false);

  // Modais de Cadastros Críticos e Confirmações
  const [productModal, setProductModal] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [supplierModal, setSupplierModal] = useState(false);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState({
    show: false,
    productId: null as number | null,
    productName: '',
  });

  // Estrutura de Formulários
  const [entradaForm, setEntradaForm] = useState({
    productId: '' as string | number,
    quantity: 0,
    value: 0,
    doc: '',
    supplier: '',
  });
  const [saidaForm, setSaidaForm] = useState({
    employeeName: '',
    productId: '' as string | number,
    quantity: 0,
    reason: '',
  });
  const [transferenciaForm, setTransferenciaForm] = useState({
    productId: '' as string | number,
    quantity: 0,
    source: '',
    destination: '',
  });
  const [inventarioForm, setInventarioForm] = useState({
    productId: '' as string | number,
    countedQty: 0,
    notes: '',
  });

  const [productForm, setProductForm] = useState({
    id: null as number | null,
    code: '',
    barcode: '',
    name: '',
    category: 'Elétrica',
    brand: '',
    unit: 'Unidade',
    location: '',
    minStock: 0,
    maxStock: 100,
    currentQty: 0,
    unitCost: 0,
    sellingPrice: 0,
    supplier: '',
    notes: '',
  });
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    color: '#3b82f6',
  });
  const [supplierForm, setSupplierForm] = useState({
    name: '',
    cnpj: '',
    phone: '',
    email: '',
    address: '',
    contact: '',
  });

  const [companySettings, setCompanySettings] = useState({
    companyName: 'SAGE - Soluções de Estoque',
    logoText: 'SAGE S.A.',
    printerPort: 'LPT1 / USB',
    autoBackup: true,
  });

  // Módulo de Logs e Auditorias Autônomas
  const addLog = (action: string, details: string) => {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      username: currentUser ? currentUser.username : 'SISTEMA',
      action,
      details,
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const foundUser = users.find((u) => u.username === loginForm.username);
    if (
      foundUser &&
      foundUser.passwordHash === hashPassword(loginForm.password)
    ) {
      setCurrentUser(foundUser);
      setLoginForm({ username: '', password: '' });
      setLoginError('');
      addLog(
        'LOGIN',
        `O usuário ${foundUser.name} realizou login com sucesso.`
      );
      triggerToast(`Bem-vindo, ${foundUser.name}!`);
    } else {
      setLoginError('Usuário ou senha incorretos.');
      addLog(
        'LOGIN_FALHO',
        `Tentativa de login malsucedida para usuário: ${loginForm.username}`
      );
    }
  };

  const handleLogout = () => {
    addLog('LOGOUT', `O usuário ${currentUser.name} encerrou a sessão.`);
    setCurrentUser(null);
    setActiveTab('dashboard');
    triggerToast('Sessão finalizada com sucesso.', 'warning');
  };

  const saveEntrada = (e: React.FormEvent) => {
    e.preventDefault();
    const prodId = Number(entradaForm.productId);
    const qty = Number(entradaForm.quantity);
    const val = Number(entradaForm.value);

    if (qty <= 0) {
      triggerToast('A quantidade inserida deve ser maior que zero.', 'error');
      return;
    }

    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === prodId) {
          const docText = entradaForm.doc
            ? ` NF: ${entradaForm.doc}`
            : ' (Sem documento informado)';
          addLog(
            'ENTRADA_MATERIAL',
            `Entrada de ${qty} ${p.unit} do produto ${p.name}.${docText}`
          );
          return { ...p, currentQty: p.currentQty + qty, unitCost: val };
        }
        return p;
      })
    );

    setEntradaModal(false);
    setSelectedProduct(null);
    triggerToast('Entrada registrada e saldo atualizado!');
  };

  const saveSaida = (e: React.FormEvent) => {
    e.preventDefault();
    const prodId = Number(saidaForm.productId);
    const qty = Number(saidaForm.quantity);

    if (qty <= 0) {
      triggerToast(
        'A quantidade de retirada deve ser maior que zero.',
        'error'
      );
      return;
    }

    let success = false;
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === prodId) {
          if (p.currentQty < qty) {
            triggerToast(
              `Erro: Estoque insuficiente! (${p.currentQty} disponível)`,
              'error'
            );
            success = false;
            return p;
          }
          addLog(
            'SAIDA_MATERIAL',
            `Retirada de ${qty} ${p.unit} do produto ${p.name} por ${saidaForm.employeeName}. Motivo: ${saidaForm.reason}`
          );
          success = true;
          return { ...p, currentQty: p.currentQty - qty };
        }
        return p;
      })
    );

    if (success) {
      setSaidaModal(false);
      setSelectedProduct(null);
      triggerToast('Retirada processada com sucesso!', 'success');
    }
  };

  const saveTransferencia = (e: React.FormEvent) => {
    e.preventDefault();
    const prodId = Number(transferenciaForm.productId);
    const qty = Number(transferenciaForm.quantity);

    if (qty <= 0) {
      triggerToast('Quantidade de transferência inválida.', 'error');
      return;
    }

    let success = false;
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === prodId) {
          if (p.currentQty < qty) {
            triggerToast(
              `Erro: Saldo insuficiente em estoque para transferência.`,
              'error'
            );
            return p;
          }
          addLog(
            'TRANSFERENCIA_ESTOQUE',
            `Transferidos ${qty} ${p.unit} de ${p.name} de: ${transferenciaForm.source} para: ${transferenciaForm.destination}`
          );
          success = true;
          return { ...p, currentQty: p.currentQty - qty };
        }
        return p;
      })
    );

    if (success) {
      setTransferenciaForm({
        productId: '',
        quantity: 0,
        source: '',
        destination: '',
      });
      setTransferenciaModal(false);
      triggerToast('Transferência física de materiais concluída.');
    }
  };

  const saveInventario = (e: React.FormEvent) => {
    e.preventDefault();
    const prodId = Number(inventarioForm.productId);
    const counted = Number(inventarioForm.countedQty);

    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === prodId) {
          const divergence = counted - p.currentQty;
          addLog(
            'INVENTARIO_BALANCO',
            `Conferência de estoque para ${p.name}. Quantidade anterior: ${p.currentQty}, Contada: ${counted}. Divergência: ${divergence}. Motivo: ${inventarioForm.notes}`
          );
          return { ...p, currentQty: counted };
        }
        return p;
      })
    );

    setInventarioForm({ productId: '', countedQty: 0, notes: '' });
    setInventarioModal(false);
    triggerToast('Conferência aplicada e ajustes lançados!');
  };

  // CRUD de Produtos
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (productForm.id) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productForm.id
            ? { ...productForm, currentQty: Number(productForm.currentQty) }
            : p
        )
      );
      addLog(
        'ALTERACAO_PRODUTO',
        `Produto ${productForm.name} alterado com sucesso.`
      );
      triggerToast('Produto updated com sucesso!');
    } else {
      const newProd = {
        ...productForm,
        id: Date.now(),
        currentQty: Number(productForm.currentQty),
      };
      setProducts((prev) => [...prev, newProd]);
      addLog(
        'CADASTRO_PRODUTO',
        `Produto ${newProd.name} cadastrado com código ${newProd.code}.`
      );
      triggerToast('Novo produto registrado!');
    }
    setProductModal(false);
  };

  const handleEditProduct = (p: any) => {
    setProductForm(p);
    setProductModal(true);
  };

  const initiateDeleteProduct = (id: number, name: string) => {
    setDeleteConfirmModal({ show: true, productId: id, productName: name });
  };

  const confirmDeleteProduct = () => {
    const { productId, productName } = deleteConfirmModal;
    if (productId) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      addLog(
        'EXCLUSAO_PRODUTO',
        `Produto ${productName} excluído do banco de dados.`
      );
      triggerToast(`Produto "${productName}" excluído.`, 'warning');
    }
    setDeleteConfirmModal({ show: false, productId: null, productName: '' });
  };

  // Backup e Restauração Automatizada
  const handleExportBackup = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(
        JSON.stringify({ products, categories, suppliers, logs, users })
      );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `SAGE_Backup_${new Date().toLocaleDateString().replace(/\//g, '-')}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addLog('BACKUP_MANUAL', 'Backup completo exportado pelo usuário.');
    triggerToast('Backup gerado e baixado!');
  };

  const handleImportBackup = (e: any) => {
    const fileReader = new FileReader();
    fileReader.onload = (event: any) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.categories) setCategories(parsed.categories);
        if (parsed.suppliers) setSuppliers(parsed.suppliers);
        if (parsed.logs) setLogs(parsed.logs);
        addLog(
          'RESTAURACAO_BACKUP',
          'Base de dados restaurada a partir de arquivo de backup externo.'
        );
        triggerToast('Banco de dados restaurado com sucesso!');
        setBackupModal(false);
      } catch (err) {
        triggerToast('Arquivo de backup inválido ou corrompido.', 'error');
      }
    };
    fileReader.readAsText(e.target.files[0]);
  };

  // Filtros aplicados em tempo real na listagem
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      searchFilter.category === 'Todos' || p.category === searchFilter.category;
    const matchesLocation =
      searchFilter.location === 'Todos' ||
      p.location.includes(searchFilter.location);

    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Métricas do Dashboard para Computação Autônoma
  const totalValue = products.reduce(
    (acc, curr) => acc + curr.currentQty * curr.unitCost,
    0
  );
  const lowStockCount = products.filter(
    (p) => p.currentQty <= p.minStock
  ).length;
  const criticalItems = products.filter((p) => p.currentQty === 0).length;

  return (
    <div
      className={
        darkMode
          ? 'dark text-slate-100 bg-slate-950 min-h-screen flex flex-col'
          : 'text-slate-800 bg-slate-50 min-h-screen flex flex-col'
      }
    >
      {/* Toast Alert Flutuante */}
      {toast.show && (
        <div
          className={`fixed top-4 right-4 z-[9999] px-6 py-4 rounded-xl shadow-2xl transition-all duration-300 transform translate-y-0 text-white font-semibold flex items-center gap-3 animate-bounce ${
            toast.type === 'error'
              ? 'bg-rose-600'
              : toast.type === 'warning'
              ? 'bg-amber-500'
              : 'bg-emerald-600'
          }`}
        >
          <span>
            {toast.type === 'error'
              ? '🚨'
              : toast.type === 'warning'
              ? '⚠️'
              : '✅'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* TELA DE AUTENTICAÇÃO (LOGIN) */}
      {!currentUser ? (
        <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-200">
            <div className="p-8 text-center bg-gradient-to-r from-indigo-600 to-indigo-800 text-white">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-4 backdrop-blur-md">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                SAGE - Estoque
              </h1>
              <p className="text-xs text-indigo-200 mt-1 uppercase tracking-wider font-semibold">
                Almoxarifado Profissional
              </p>
            </div>

            <form
              onSubmit={handleLogin}
              className="p-8 space-y-5 dark:text-slate-200 text-slate-700"
            >
              {loginError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-xl text-xs font-semibold border border-red-100 dark:border-red-950 text-center">
                  ⚠️ {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Usuário
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: admin"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-extrabold transition shadow-lg shadow-indigo-200 dark:shadow-none"
              >
                Acessar Painel
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Sidebar de Navegação */}
          <aside
            className={`w-full md:w-64 flex-shrink-0 border-b md:border-b-0 md:border-r transition-colors duration-200 ${
              darkMode
                ? 'bg-slate-900 border-slate-800'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-lg">
                    {companySettings.logoText}
                  </h2>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Almoxarifado Pro
                  </p>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-slate-500 hover:text-slate-800 focus:outline-none"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>

            {/* Links de Rota / Navegação */}
            <nav
              className={`p-4 space-y-1 ${
                mobileMenuOpen ? 'block' : 'hidden md:block'
              }`}
            >
              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-3 mb-2">
                Visão Geral
              </p>
              <button
                onClick={() => {
                  setActiveTab('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'dashboard'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Dashboard
              </button>

              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-3 pt-4 mb-2">
                Cadastros
              </p>
              <button
                onClick={() => {
                  setActiveTab('produtos');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'produtos'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Produtos
              </button>
              <button
                onClick={() => {
                  setActiveTab('categorias');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'categorias'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Categorias
              </button>
              <button
                onClick={() => {
                  setActiveTab('fornecedores');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'fornecedores'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Fornecedores
              </button>

              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-3 pt-4 mb-2">
                Movimentação
              </p>
              <button
                onClick={() => {
                  setActiveTab('estoque');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'estoque'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Estoque (Movimentação)
              </button>
              <button
                onClick={() => {
                  setActiveTab('transferencias');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'transferencias'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Transferências
              </button>
              <button
                onClick={() => {
                  setActiveTab('inventario');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'inventario'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Inventário / Balanço
              </button>

              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-3 pt-4 mb-2">
                Relatórios & Logs
              </p>
              <button
                onClick={() => {
                  setActiveTab('relatorios');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'relatorios'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Gerador de Relatórios
              </button>
              <button
                onClick={() => {
                  setActiveTab('logs');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'logs'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Logs de Auditoria
              </button>

              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 px-3 pt-4 mb-2">
                SISTEMA
              </p>
              <button
                onClick={() => {
                  setActiveTab('configuracoes');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === 'configuracoes'
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Configurações
              </button>
            </nav>
          </aside>

          {/* Área Principal de Trabalho */}
          <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
            {/* Header de Controle de Usuário */}
            <header className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-lg font-bold">
                  Sessão: {currentUser.role}
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Olá,{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    {currentUser.name}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Switch de Tema */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  title="Mudar Tema"
                >
                  {darkMode ? '☀️ Claro' : '🌙 Escuro'}
                </button>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 font-bold text-sm rounded-xl transition"
                >
                  Sair
                </button>
              </div>
            </header>

            {/* Conteúdo Dinâmico */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* ABA: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight">
                        {companySettings.companyName}
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Visão geral do inventário, saídas e movimentações do
                        almoxarifado físico.
                      </p>
                    </div>
                  </div>

                  {/* Cards de Métricas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Produtos Cadastrados
                      </p>
                      <h3 className="text-2xl font-black mt-2 text-indigo-600">
                        {products.length}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Classificados em {categories.length} categorias
                      </p>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Estoque Crítico (Falta)
                      </p>
                      <h3 className="text-2xl font-black mt-2 text-rose-500">
                        {criticalItems}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Itens sem saldo disponível físico
                      </p>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Abaixo do Estoque Mínimo
                      </p>
                      <h3 className="text-2xl font-black mt-2 text-amber-500">
                        {lowStockCount}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Necessitam de nova compra / reposição
                      </p>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Valor Ativo Estimado
                      </p>
                      <h3 className="text-2xl font-black mt-2 text-emerald-600">
                        R${' '}
                        {totalValue.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Avaliado com base no custo de aquisição
                      </p>
                    </div>
                  </div>

                  {/* Alertas Críticos do Sistema */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Alertas de Estoque Baixo */}
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                        ⚠️ Alertas de Estoque Mínimo atingido
                      </h4>
                      <div className="space-y-3">
                        {products
                          .filter((p) => p.currentQty <= p.minStock)
                          .map((p) => (
                            <div
                              key={p.id}
                              className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs"
                            >
                              <div>
                                <span className="font-bold">{p.name}</span>
                                <p className="text-[10px] text-slate-400">
                                  Localização: {p.location} • Fornecedor:{' '}
                                  {p.supplier}
                                </p>
                              </div>
                              <span className="px-2.5 py-1 bg-red-100 dark:bg-red-950/20 text-red-500 font-bold rounded-lg text-[10px]">
                                Contagem: {p.currentQty} / Min: {p.minStock}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Últimas Movimentações */}
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                        📜 Últimas Movimentações Auditadas
                      </h4>
                      <div className="space-y-3">
                        {logs.slice(0, 5).map((l) => (
                          <div
                            key={l.id}
                            className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs space-y-1"
                          >
                            <div className="flex justify-between">
                              <span className="font-bold uppercase text-[9px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                                {l.action}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {new Date(l.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300">
                              {l.details}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: CADASTRO DE PRODUTOS */}
              {activeTab === 'produtos' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Cadastro Geral de Produtos
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Painel geral de cadastro, controle e precificação de
                        estoque.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setProductForm({
                          id: null,
                          code: '',
                          barcode: '',
                          name: '',
                          category: 'Elétrica',
                          brand: '',
                          unit: 'Unidade',
                          location: '',
                          minStock: 0,
                          maxStock: 100,
                          currentQty: 0,
                          unitCost: 0,
                          sellingPrice: 0,
                          supplier: '',
                          notes: '',
                        });
                        setProductModal(true);
                      }}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition flex items-center gap-2"
                    >
                      ➕ Cadastrar Novo Produto
                    </button>
                  </div>

                  {/* Filtros e Pesquisas */}
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 items-center">
                    <div className="flex-1 min-w-[240px]">
                      <input
                        type="text"
                        placeholder="Buscar por nome, SKU, código de barras, marca, localização..."
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>

                    <div>
                      <select
                        className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                        value={searchFilter.category}
                        onChange={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            category: e.target.value,
                          })
                        }
                      >
                        <option value="Todos">Todas as Categorias</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Tabela de Produtos */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <th className="py-4 px-6">Código / Cód. Barras</th>
                            <th className="py-4 px-6">Nome do Item</th>
                            <th className="py-4 px-6">Categoria</th>
                            <th className="py-4 px-6">Marca</th>
                            <th className="py-4 px-6">Localização</th>
                            <th className="py-4 px-6 text-center">
                              Quantidade
                            </th>
                            <th className="py-4 px-6 text-right">
                              Valor Custo (R$)
                            </th>
                            <th className="py-4 px-6 text-right">
                              Valor Venda (R$)
                            </th>
                            <th className="py-4 px-6 text-center">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 dark:divide-slate-800/50">
                          {filteredProducts.map((p) => {
                            const isLow = p.currentQty <= p.minStock;
                            return (
                              <tr
                                key={p.id}
                                className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                              >
                                <td className="py-4 px-6 font-mono font-semibold text-slate-500">
                                  <span>{p.code}</span>
                                  <p className="text-[10px] text-slate-400">
                                    {p.barcode}
                                  </p>
                                </td>
                                <td className="py-4 px-6 font-bold">
                                  {p.name}{' '}
                                  <p className="text-[10px] text-slate-400 font-normal">
                                    Unidade: {p.unit}
                                  </p>
                                </td>
                                <td className="py-4 px-6 font-semibold text-indigo-600 dark:text-indigo-400">
                                  {p.category}
                                </td>
                                <td className="py-4 px-6">{p.brand}</td>
                                <td className="py-4 px-6 text-slate-500">
                                  {p.location}
                                </td>
                                <td className="py-4 px-6 text-center">
                                  <span
                                    className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                                      isLow
                                        ? 'bg-red-50 dark:bg-red-950/20 text-red-500 border border-red-100 dark:border-red-950'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {p.currentQty} {p.unit}
                                  </span>
                                </td>
                                <td className="py-4 px-6 text-right font-mono">
                                  R$ {p.unitCost.toFixed(2)}
                                </td>
                                <td className="py-4 px-6 text-right font-mono font-semibold text-emerald-600">
                                  R$ {p.sellingPrice.toFixed(2)}
                                </td>
                                <td className="py-4 px-6 text-center">
                                  <div className="inline-flex gap-2">
                                    <button
                                      onClick={() => handleEditProduct(p)}
                                      className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 rounded-lg transition"
                                      title="Editar"
                                    >
                                      ✏️
                                    </button>
                                    <button
                                      onClick={() =>
                                        initiateDeleteProduct(p.id, p.name)
                                      }
                                      className="p-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 hover:bg-rose-100 rounded-lg transition"
                                      title="Excluir"
                                    >
                                      🗑️
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: CATEGORIAS */}
              {activeTab === 'categorias' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Gerenciador de Categorias
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Estruturação de setores de estocagem para o almoxarifado
                        técnico.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCategoryForm({ name: '', color: '#3b82f6' });
                        setCategoryModal(true);
                      }}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition"
                    >
                      ➕ Nova Categoria
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((c) => {
                      const count = products.filter(
                        (p) => p.category === c.name
                      ).length;
                      return (
                        <div
                          key={c.id}
                          className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4"
                        >
                          <div
                            className="w-4 h-12 rounded-full"
                            style={{ backgroundColor: c.color }}
                          />
                          <div className="flex-1">
                            <h4 className="font-bold text-sm">{c.name}</h4>
                            <p className="text-xs text-slate-400 mt-1">
                              {count} Produtos Vinculados
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ABA: FORNECEDORES */}
              {activeTab === 'fornecedores' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Cadastro de Fornecedores
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Gerencie a rede de parceiros comerciais e distribuidores
                        técnicos.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSupplierForm({
                          name: '',
                          cnpj: '',
                          phone: '',
                          email: '',
                          address: '',
                          contact: '',
                        });
                        setSupplierModal(true);
                      }}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition"
                    >
                      ➕ Novo Fornecedor
                    </button>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="py-4 px-6">Nome do Fornecedor</th>
                          <th className="py-4 px-6">CNPJ</th>
                          <th className="py-4 px-6">Contato Responsável</th>
                          <th className="py-4 px-6">Telefone</th>
                          <th className="py-4 px-6">Email</th>
                          <th className="py-4 px-6">Endereço</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-150 dark:divide-slate-800/50">
                        {suppliers.map((s) => (
                          <tr
                            key={s.id}
                            className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                          >
                            <td className="py-4 px-6 font-bold">{s.name}</td>
                            <td className="py-4 px-6 font-mono text-slate-500">
                              {s.cnpj}
                            </td>
                            <td className="py-4 px-6">{s.contact}</td>
                            <td className="py-4 px-6 font-semibold">
                              {s.phone}
                            </td>
                            <td className="py-4 px-6 text-indigo-600 dark:text-indigo-400">
                              {s.email}
                            </td>
                            <td className="py-4 px-6 text-slate-500 text-xs">
                              {s.address}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ABA: ESTOQUE (Movimentação Consolidada) */}
              {activeTab === 'estoque' && (
                <div className="space-y-6">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Painel de Estoque para Movimentação
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Clique nos botões de ação rápida para aplicar entradas
                        ou saídas em produtos específicos.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                      <input
                        type="text"
                        placeholder="Buscar por nome, marca ou SKU..."
                        className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm w-full sm:w-64"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />

                      <select
                        className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                        value={searchFilter.category}
                        onChange={(e) =>
                          setSearchFilter({
                            ...searchFilter,
                            category: e.target.value,
                          })
                        }
                      >
                        <option value="Todos">Todas Categorias</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Tabela de Produtos para Movimentação Direta */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <th className="py-4 px-6">Código / Cód. Barras</th>
                            <th className="py-4 px-6">Nome do Item</th>
                            <th className="py-4 px-6">Categoria</th>
                            <th className="py-4 px-6">Localização</th>
                            <th className="py-4 px-6 text-center">Qtd Atual</th>
                            <th className="py-4 px-6 text-center">
                              Movimentação Direta
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 dark:divide-slate-800/50 text-sm">
                          {filteredProducts.map((p) => {
                            const isLow = p.currentQty <= p.minStock;
                            return (
                              <tr
                                key={p.id}
                                className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition"
                              >
                                <td className="py-4 px-6 font-mono text-xs">
                                  <span className="font-bold">{p.code}</span>
                                  <p className="text-[10px] text-slate-400 mt-0.5">
                                    {p.barcode}
                                  </p>
                                </td>
                                <td className="py-4 px-6 font-semibold">
                                  {p.name}
                                  <p className="text-xs text-slate-400 font-normal mt-0.5">
                                    {p.brand} • {p.unit}
                                  </p>
                                </td>
                                <td className="py-4 px-6">
                                  <span
                                    className="px-2 py-1 text-xs rounded-full font-medium"
                                    style={{
                                      backgroundColor: `${
                                        categories.find(
                                          (c) => c.name === p.category
                                        )?.color
                                      }15`,
                                      color: categories.find(
                                        (c) => c.name === p.category
                                      )?.color,
                                    }}
                                  >
                                    {p.category}
                                  </span>
                                </td>
                                <td className="py-4 px-6 text-slate-500 text-xs">
                                  {p.location}
                                </td>
                                <td className="py-4 px-6 text-center">
                                  <span
                                    className={`px-2.5 py-1 text-xs rounded-lg font-bold ${
                                      isLow
                                        ? 'bg-red-50 dark:bg-red-950/20 text-red-500 border border-red-100 dark:border-red-950'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {p.currentQty} {p.unit}
                                  </span>
                                </td>
                                <td className="py-4 px-6 text-center">
                                  <div className="inline-flex gap-2">
                                    <button
                                      onClick={() => {
                                        setSelectedProduct(p);
                                        setEntradaForm({
                                          productId: p.id,
                                          quantity: 1,
                                          value: p.unitCost,
                                          doc: '',
                                          supplier: p.supplier,
                                        });
                                        setEntradaModal(true);
                                      }}
                                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                                    >
                                      📥 Entrada
                                    </button>
                                    <button
                                      onClick={() => {
                                        setSelectedProduct(p);
                                        setSaidaForm({
                                          employeeName: '',
                                          productId: p.id,
                                          quantity: 1,
                                          reason: '',
                                        });
                                        setSaidaModal(true);
                                      }}
                                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                                    >
                                      📤 Saída
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: TRANSFERÊNCIAS */}
              {activeTab === 'transferencias' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Histórico de Transferências de Filiais
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Transferências e redistribuições físicas de insumos
                        entre depósitos cadastrados.
                      </p>
                    </div>

                    <button
                      onClick={() => setTransferenciaModal(true)}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition"
                    >
                      🔄 Transferir Material
                    </button>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 tracking-wide uppercase">
                      Logs de Rota e Transferências Físicas
                    </div>
                    <div className="p-6">
                      <div className="space-y-3">
                        {logs.filter(
                          (l) => l.action === 'TRANSFERENCIA_ESTOQUE'
                        ).length === 0 ? (
                          <p className="text-xs text-slate-400 text-center py-6">
                            Nenhuma transferência de depósito registrada
                            recentemente.
                          </p>
                        ) : (
                          logs
                            .filter((l) => l.action === 'TRANSFERENCIA_ESTOQUE')
                            .map((l) => (
                              <div
                                key={l.id}
                                className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs flex justify-between items-center"
                              >
                                <div>
                                  <span className="font-extrabold text-slate-800 dark:text-slate-200">
                                    Transferência Efetuada
                                  </span>
                                  <p className="text-slate-500 dark:text-slate-400 mt-1">
                                    {l.details}
                                  </p>
                                </div>
                                <span className="text-[10px] text-slate-400">
                                  {new Date(l.timestamp).toLocaleString()}
                                </span>
                              </div>
                            ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: INVENTÁRIOS */}
              {activeTab === 'inventario' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight">
                        Inventários de Balanço Corretivo
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Verificação de inconsistências físicas contra o banco de
                        dados lógico com reajuste automático de saldos.
                      </p>
                    </div>

                    <button
                      onClick={() => setInventarioModal(true)}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition"
                    >
                      📋 Novo Balanço de Ajuste
                    </button>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase">
                      Divergências e Lançamentos Registrados
                    </div>
                    <div className="p-6">
                      <div className="space-y-3">
                        {logs.filter((l) => l.action === 'INVENTARIO_BALANCO')
                          .length === 0 ? (
                          <p className="text-xs text-slate-400 text-center py-6">
                            Nenhum reajuste ou inventário físico foi lançado.
                          </p>
                        ) : (
                          logs
                            .filter((l) => l.action === 'INVENTARIO_BALANCO')
                            .map((l) => (
                              <div
                                key={l.id}
                                className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs space-y-2"
                              >
                                <div className="flex justify-between">
                                  <span className="font-extrabold text-amber-500">
                                    Balanço Auditado
                                  </span>
                                  <span className="text-[10px] text-slate-400">
                                    {new Date(l.timestamp).toLocaleString()}
                                  </span>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400">
                                  {l.details}
                                </p>
                              </div>
                            ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: RELATÓRIOS */}
              {activeTab === 'relatorios' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">
                      Gerador e Exportador de Relatórios Estocásticos
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Selecione uma categoria abaixo para gerar e simular a
                      exportação estruturada em arquivo ou impressão.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm">
                          Estoque Geral de Insumos
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Exibe a contagem física de cada material do sistema.
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          triggerToast(
                            'Relatório de estoque geral exportado com sucesso!'
                          )
                        }
                        className="mt-6 w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold rounded-xl text-xs transition"
                      >
                        Exportar Relatório (CSV)
                      </button>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm">
                          Produtos Críticos de Suprimento
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Exibe apenas os materiais com contagem abaixo do
                          limite de segurança estipulado.
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          triggerToast(
                            'Relatório de produtos críticos enviado por e-mail.'
                          )
                        }
                        className="mt-6 w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold rounded-xl text-xs transition"
                      >
                        Exportar Relatório (CSV)
                      </button>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm">
                          Histórico Consolidado de Transações
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Auditoria de todas as ações de entradas, saídas e
                          ajustes estocásticos.
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          triggerToast(
                            'Histórico consolidado gerado com sucesso!'
                          )
                        }
                        className="mt-6 w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold rounded-xl text-xs transition"
                      >
                        Exportar Relatório (CSV)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: LOGS DE AUDITORIA */}
              {activeTab === 'logs' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">
                      Logs e Auditoria Imutável do Sistema
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Rastreabilidade completa de ações críticas efetuadas pelos
                      operadores.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            <th className="py-4 px-6">Data / Hora</th>
                            <th className="py-4 px-6">Operador</th>
                            <th className="py-4 px-6">Ação Realizada</th>
                            <th className="py-4 px-6">Detalhamento Técnico</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 dark:divide-slate-800/50">
                          {logs.map((l) => (
                            <tr
                              key={l.id}
                              className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                            >
                              <td className="py-4 px-6 font-mono text-slate-500">
                                {new Date(l.timestamp).toLocaleString()}
                              </td>
                              <td className="py-4 px-6 font-bold">
                                {l.username}
                              </td>
                              <td className="py-4 px-6">
                                <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded text-[10px] font-bold">
                                  {l.action}
                                </span>
                              </td>
                              <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                                {l.details}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: CONFIGURAÇÕES */}
              {activeTab === 'configuracoes' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">
                      Configurações do Sistema
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Ajuste os parâmetros fundamentais de funcionamento e
                      auditoria.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                      <h4 className="font-extrabold text-sm">
                        Dados da Corporação
                      </h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                            Nome Exibido
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                            value={companySettings.companyName}
                            onChange={(e) =>
                              setCompanySettings({
                                ...companySettings,
                                companyName: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                            Nome Simplificado / Logo
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                            value={companySettings.logoText}
                            onChange={(e) =>
                              setCompanySettings({
                                ...companySettings,
                                logoText: e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-extrabold text-sm">
                          Exportação e Backups Lógicos
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Garanta a segurança física das informações gerando uma
                          cópia JSON offline.
                        </p>
                      </div>

                      <div className="flex gap-4 mt-6">
                        <button
                          onClick={handleExportBackup}
                          className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition"
                        >
                          Fazer Backup Completo
                        </button>
                        <button
                          onClick={() => setBackupModal(true)}
                          className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-xs transition"
                        >
                          Restaurar Backup
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      )}

      {/* ==========================================
          MODAIS OPERACIONAIS E FORMULÁRIOS
          ========================================== */}

      {/* Modal: Nova Entrada de Estoque */}
      {entradaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-xl mb-6">
              Registrar Entrada de Material
            </h3>

            <form onSubmit={saveEntrada} className="space-y-4">
              {selectedProduct ? (
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Produto Selecionado
                  </label>
                  <div className="px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700">
                    {selectedProduct.name}{' '}
                    <span className="text-xs text-slate-400 font-mono">
                      ({selectedProduct.code})
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Selecionar Produto
                  </label>
                  <select
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    onChange={(e) => {
                      const prod = products.find(
                        (p) => p.id === Number(e.target.value)
                      );
                      setEntradaForm({
                        ...entradaForm,
                        productId: e.target.value,
                        value: prod ? prod.unitCost : 0,
                        supplier: prod ? prod.supplier : '',
                      });
                    }}
                  >
                    <option value="">Selecione...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.code})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Quantidade
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={entradaForm.quantity || ''}
                    onChange={(e: any) =>
                      setEntradaForm({
                        ...entradaForm,
                        quantity: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Custo Unitário (R$)
                  </label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    min="0"
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={entradaForm.value || ''}
                    onChange={(e: any) =>
                      setEntradaForm({ ...entradaForm, value: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Documento de Origem (Nota Fiscal) — Opcional
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  placeholder="Ex: NF-12345 (Opcional)"
                  value={entradaForm.doc}
                  onChange={(e) =>
                    setEntradaForm({ ...entradaForm, doc: e.target.value })
                  }
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs"
                >
                  Confirmar Entrada
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEntradaModal(false);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 border border-slate-200 dark:border-slate-800 py-3 rounded-xl text-slate-500 font-bold text-xs"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Nova Retirada / Saída */}
      {saidaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-xl mb-6">
              Registrar Saída (Retirada)
            </h3>

            <form onSubmit={saveSaida} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Funcionário Solicitante
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none text-xs"
                  placeholder="Digite o nome completo do solicitante..."
                  value={saidaForm.employeeName}
                  onChange={(e) =>
                    setSaidaForm({ ...saidaForm, employeeName: e.target.value })
                  }
                />
              </div>

              {selectedProduct ? (
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Produto Selecionado
                  </label>
                  <div className="px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700">
                    {selectedProduct.name}{' '}
                    <span className="text-xs text-slate-400 font-mono">
                      ({selectedProduct.code})
                    </span>{' '}
                    —{' '}
                    <span className="text-emerald-500 text-xs font-bold">
                      Disp: {selectedProduct.currentQty} {selectedProduct.unit}
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Selecionar Material/Produto
                  </label>
                  <select
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={saidaForm.productId}
                    onChange={(e) =>
                      setSaidaForm({ ...saidaForm, productId: e.target.value })
                    }
                  >
                    <option value="">Selecione...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Disponível: {p.currentQty} {p.unit})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Quantidade
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={saidaForm.quantity || ''}
                  onChange={(e: any) =>
                    setSaidaForm({ ...saidaForm, quantity: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Justificativa / Motivo
                </label>
                <textarea
                  required
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl h-20 resize-none text-xs"
                  placeholder="Ex: Reparo elétrico emergencial no bloco B..."
                  value={saidaForm.reason}
                  onChange={(e) =>
                    setSaidaForm({ ...saidaForm, reason: e.target.value })
                  }
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl text-xs"
                >
                  Processar Saída
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSaidaModal(false);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 border border-slate-200 dark:border-slate-800 py-3 rounded-xl text-slate-500 font-bold text-xs"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Transferência de Material */}
      {transferenciaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-xl mb-6">
              Transferir entre Depósitos
            </h3>

            <form onSubmit={saveTransferencia} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Selecionar Produto
                </label>
                <select
                  required
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={transferenciaForm.productId}
                  onChange={(e) =>
                    setTransferenciaForm({
                      ...transferenciaForm,
                      productId: e.target.value,
                    })
                  }
                >
                  <option value="">Selecione...</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Disponível: {p.currentQty} {p.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Origem
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    placeholder="Ex: Depósito A"
                    value={transferenciaForm.source}
                    onChange={(e) =>
                      setTransferenciaForm({
                        ...transferenciaForm,
                        source: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Destino
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    placeholder="Ex: Filial Sul"
                    value={transferenciaForm.destination}
                    onChange={(e) =>
                      setTransferenciaForm({
                        ...transferenciaForm,
                        destination: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Quantidade
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={transferenciaForm.quantity || ''}
                  onChange={(e: any) =>
                    setTransferenciaForm({
                      ...transferenciaForm,
                      quantity: e.target.value,
                    })
                  }
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs"
                >
                  Confirmar Transferência
                </button>
                <button
                  type="button"
                  onClick={() => setTransferenciaModal(false)}
                  className="flex-1 border border-slate-200 dark:border-slate-800 py-3 rounded-xl text-slate-500 font-bold text-xs"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Balanço de Inventário */}
      {inventarioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-xl mb-6">
              Lançar Balanço Corretivo
            </h3>

            <form onSubmit={saveInventario} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Selecionar Produto para Ajuste
                </label>
                <select
                  required
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={inventarioForm.productId}
                  onChange={(e) =>
                    setInventarioForm({
                      ...inventarioForm,
                      productId: e.target.value,
                    })
                  }
                >
                  <option value="">Selecione...</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Saldo Atual: {p.currentQty})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Quantidade Contada Fisicamente
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={inventarioForm.countedQty}
                  onChange={(e: any) =>
                    setInventarioForm({
                      ...inventarioForm,
                      countedQty: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Notas / Justificativa do Ajuste
                </label>
                <textarea
                  required
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs h-20 resize-none"
                  placeholder="Ex: Quebra acidental de embalagem detectada na prateleira..."
                  value={inventarioForm.notes}
                  onChange={(e) =>
                    setInventarioForm({
                      ...inventarioForm,
                      notes: e.target.value,
                    })
                  }
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs"
                >
                  Aplicar Ajustes
                </button>
                <button
                  type="button"
                  onClick={() => setInventarioModal(false)}
                  className="flex-1 border border-slate-200 dark:border-slate-800 py-3 rounded-xl text-slate-500 font-bold text-xs"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Cadastro/Edição de Produto */}
      {productModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-2xl w-full mx-4 my-8 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-xl mb-6">
              {productForm.id
                ? '✏️ Editar Informações do Produto'
                : '➕ Cadastrar Novo Insumo Técnico'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Código Único (SKU)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.code}
                    onChange={(e) =>
                      setProductForm({ ...productForm, code: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Código de Barras (EAN)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.barcode}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        barcode: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Nome do Produto
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm({ ...productForm, name: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Categoria
                  </label>
                  <select
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                      })
                    }
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Marca
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.brand}
                    onChange={(e) =>
                      setProductForm({ ...productForm, brand: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Unidade de Medida
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Metro, Unidade, Caixa"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.unit}
                    onChange={(e) =>
                      setProductForm({ ...productForm, unit: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Localização Física
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Prateleira B2"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.location}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        location: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Estoque Mínimo
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.minStock}
                    onChange={(e: any) =>
                      setProductForm({
                        ...productForm,
                        minStock: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Estoque Máximo
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.maxStock}
                    onChange={(e: any) =>
                      setProductForm({
                        ...productForm,
                        maxStock: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Estoque Inicial
                  </label>
                  <input
                    type="number"
                    required
                    disabled={!!productForm.id}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs disabled:opacity-55"
                    value={productForm.currentQty}
                    onChange={(e: any) =>
                      setProductForm({
                        ...productForm,
                        currentQty: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Preço de Custo (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.unitCost}
                    onChange={(e: any) =>
                      setProductForm({
                        ...productForm,
                        unitCost: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">
                    Preço de Venda (R$)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    value={productForm.sellingPrice}
                    onChange={(e: any) =>
                      setProductForm({
                        ...productForm,
                        sellingPrice: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">
                  Fornecedor Associado
                </label>
                <select
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                  value={productForm.supplier}
                  onChange={(e) =>
                    setProductForm({ ...productForm, supplier: e.target.value })
                  }
                >
                  <option value="">Nenhum fornecedor selecionado</option>
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs"
                >
                  Salvar Alterações
                </button>
                <button
                  type="button"
                  onClick={() => setProductModal(false)}
                  className="flex-1 border border-slate-200 dark:border-slate-800 py-3 rounded-xl text-slate-500 font-bold text-xs"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Importar Backup */}
      {backupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-lg mb-4">
              Restaurar Banco de Dados
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Atenção: A importação de um backup substituirá integralmente os
              registros locais.
            </p>

            <input
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />

            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => setBackupModal(false)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-500"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Customizado: Confirmação de Exclusão (Evita usar confirm) */}
      {deleteConfirmModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-lg text-rose-500 mb-2">
              ⚠️ Confirmar Exclusão
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Atenção: Tem certeza de que deseja remover o produto{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                "{deleteConfirmModal.productName}"
              </strong>{' '}
              permanentemente do sistema?
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmDeleteProduct}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition"
              >
                Sim, Remover
              </button>
              <button
                onClick={() =>
                  setDeleteConfirmModal({
                    show: false,
                    productId: null,
                    productName: '',
                  })
                }
                className="flex-1 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-500"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
