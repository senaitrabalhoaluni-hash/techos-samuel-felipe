const API = '/api';
let token = localStorage.getItem('techos_token') || '';
let usuarioLogado = JSON.parse(localStorage.getItem('techos_user') || 'null');
let cacheEquipamentos = [];

function headersAuth() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

function alternarAbaAuth(aba) {
  document.getElementById('auth-msg').textContent = '';
  document.getElementById('tab-login').classList.toggle('active', aba === 'login');
  document.getElementById('tab-register').classList.toggle('active', aba === 'register');
  document.getElementById('form-login').classList.toggle('hidden', aba !== 'login');
  document.getElementById('form-register').classList.toggle('hidden', aba !== 'register');
}

// REGISTO
document.getElementById('form-register').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    nome: document.getElementById('reg-nome').value,
    email: document.getElementById('reg-email').value,
    senha: document.getElementById('reg-senha').value,
    perfil: document.getElementById('reg-perfil').value
  };

  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json();

  if (!res.ok) {
    document.getElementById('auth-msg').style.color = '#f87171';
    document.getElementById('auth-msg').textContent = data.erro || 'Erro ao registar';
    return;
  }

  alternarAbaAuth('login');
  document.getElementById('auth-msg').style.color = '#34d399';
  document.getElementById('auth-msg').textContent = 'Conta criada! Inicie sessão.';
});

// LOGIN
document.getElementById('form-login').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    email: document.getElementById('login-email').value,
    senha: document.getElementById('login-senha').value
  };

  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json();

  if (!res.ok) {
    document.getElementById('auth-msg').style.color = '#f87171';
    document.getElementById('auth-msg').textContent = data.erro || 'Falha no login';
    return;
  }

  token = data.token;
  usuarioLogado = data.usuario;
  localStorage.setItem('techos_token', token);
  localStorage.setItem('techos_user', JSON.stringify(usuarioLogado));
  iniciarPainel();
});

function logout() {
  localStorage.removeItem('techos_token');
  localStorage.removeItem('techos_user');
  location.reload();
}

function navegar(secao) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  document.getElementById(`sec-${secao}`).classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.section === secao);
  });
}

async function iniciarPainel() {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-screen').classList.remove('hidden');
  document.getElementById('user-badge').textContent = `${usuarioLogado.nome} (${usuarioLogado.perfil})`;
  await carregarTudo();
}

async function carregarTudo() {
  await Promise.all([
    carregarClientes(),
    carregarEquipamentos(),
    carregarTecnicos(),
    carregarOS()
  ]);
}

// CLIENTES
async function carregarClientes() {
  const res = await fetch(`${API}/clientes`, { headers: headersAuth() });
  if (res.status === 401 || res.status === 403) return logout();
  const clientes = await res.json();

  document.getElementById('kpi-clientes').textContent = clientes.length;

  const tbody = document.getElementById('tabela-clientes');
  tbody.innerHTML = clientes.map(c => `
    <tr>
      <td>#${c.id}</td>
      <td>${c.nome}</td>
      <td>${c.documento || c.cpf_cnpj || '-'}</td>
      <td>${c.telefone || '-'}</td>
      <td>${c.email || '-'}</td>
      <td><button class="btn-del" onclick="excluirCliente(${c.id})">Excluir</button></td>
    </tr>
  `).join('');

  const opcoes = '<option value="">Selecione o Cliente</option>' +
    clientes.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  document.getElementById('eq-cliente').innerHTML = opcoes;
  document.getElementById('os-cliente').innerHTML = opcoes;
}

document.getElementById('form-cliente').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    nome: document.getElementById('cli-nome').value,
    documento: document.getElementById('cli-cpf').value,
    telefone: document.getElementById('cli-telefone').value,
    email: document.getElementById('cli-email').value
  };
  await fetch(`${API}/clientes`, { method: 'POST', headers: headersAuth(), body: JSON.stringify(body) });
  e.target.reset();
  carregarClientes();
});

async function excluirCliente(id) {
  await fetch(`${API}/clientes/${id}`, { method: 'DELETE', headers: headersAuth() });
  carregarTudo();
}

// EQUIPAMENTOS
async function carregarEquipamentos() {
  const res = await fetch(`${API}/equipamentos`, { headers: headersAuth() });
  cacheEquipamentos = await res.json();

  document.getElementById('kpi-equipamentos').textContent = cacheEquipamentos.length;

  document.getElementById('tabela-equipamentos').innerHTML = cacheEquipamentos.map(eq => `
    <tr>
      <td>#${eq.id}</td>
      <td>${eq.cliente_nome}</td>
      <td>${eq.tipo}</td>
      <td>${eq.marca_modelo}</td>
      <td>${eq.numero_serie || '-'}</td>
      <td><button class="btn-del" onclick="excluirEquipamento(${eq.id})">Excluir</button></td>
    </tr>
  `).join('');

  atualizarSelectEquipamentosOS();
}

function atualizarSelectEquipamentosOS() {
  const clienteId = document.getElementById('os-cliente').value;
  const filtrados = clienteId
    ? cacheEquipamentos.filter(eq => String(eq.cliente_id) === String(clienteId))
    : cacheEquipamentos;

  document.getElementById('os-equipamento').innerHTML =
    '<option value="">Selecione o Equipamento</option>' +
    filtrados.map(eq => `<option value="${eq.id}">${eq.tipo} — ${eq.marca_modelo}</option>`).join('');
}

document.getElementById('os-cliente').addEventListener('change', atualizarSelectEquipamentosOS);

document.getElementById('form-equipamento').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    cliente_id: document.getElementById('eq-cliente').value,
    tipo: document.getElementById('eq-tipo').value,
    marca_modelo: document.getElementById('eq-modelo').value,
    numero_serie: document.getElementById('eq-serie').value
  };
  await fetch(`${API}/equipamentos`, { method: 'POST', headers: headersAuth(), body: JSON.stringify(body) });
  e.target.reset();
  carregarEquipamentos();
});

async function excluirEquipamento(id) {
  await fetch(`${API}/equipamentos/${id}`, { method: 'DELETE', headers: headersAuth() });
  carregarTudo();
}

// TÉCNICOS
async function carregarTecnicos() {
  const res = await fetch(`${API}/auth/usuarios`);
  const usuarios = await res.json();

  const opts = usuarios.map(u => `<option value="${u.id}">${u.nome}</option>`).join('');
  document.getElementById('os-tecnico').innerHTML = '<option value="">Técnico Responsável (Opcional)</option>' + opts;
  document.getElementById('filtro-tecnico').innerHTML = '<option value="">Todos os Técnicos</option>' + opts;
}

// ORDENS DE SERVIÇO
async function carregarOS(query = '') {
  const res = await fetch(`${API}/os${query}`, { headers: headersAuth() });
  const lista = await res.json();

  if (!query) {
    const abertas = lista.filter(o => ['aberta', 'em_andamento', 'aguardando_peca'].includes(o.status)).length;
    const concluidas = lista.filter(o => o.status === 'concluida').length;
    document.getElementById('kpi-os-abertas').textContent = abertas;
    document.getElementById('kpi-os-concluidas').textContent = concluidas;

    document.getElementById('tabela-os').innerHTML = lista.map(os => `
      <tr>
        <td>#${os.id}</td>
        <td>${os.cliente_nome}</td>
        <td>${os.equipamento_tipo} (${os.equipamento_modelo})</td>
        <td>${os.descricao_problema}</td>
        <td>${os.tecnico_nome || 'Não atribuído'}</td>
        <td><span class="badge st-${os.status}">${os.status.replace('_', ' ')}</span></td>
        <td>
          <select class="status-select" onchange="atualizarStatusOS(${os.id}, this.value)">
            <option value="aberta" ${os.status === 'aberta' ? 'selected' : ''}>Aberta</option>
            <option value="em_andamento" ${os.status === 'em_andamento' ? 'selected' : ''}>Em Andamento</option>
            <option value="aguardando_peca" ${os.status === 'aguardando_peca' ? 'selected' : ''}>Aguardando Peça</option>
            <option value="concluida" ${os.status === 'concluida' ? 'selected' : ''}>Concluída</option>
            <option value="cancelada" ${os.status === 'cancelada' ? 'selected' : ''}>Cancelada</option>
          </select>
        </td>
      </tr>
    `).join('');
  }

  document.getElementById('tabela-relatorios').innerHTML = lista.map(os => `
    <tr>
      <td>#${os.id}</td>
      <td>${new Date(os.data_abertura).toLocaleDateString('pt-PT')}</td>
      <td>${os.cliente_nome}</td>
      <td>${os.equipamento_tipo} — ${os.equipamento_modelo}</td>
      <td>${os.tecnico_nome || '-'}</td>
      <td><span class="badge st-${os.status}">${os.status.replace('_', ' ')}</span></td>
    </tr>
  `).join('');
}

document.getElementById('form-os').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    cliente_id: document.getElementById('os-cliente').value,
    equipamento_id: document.getElementById('os-equipamento').value,
    tecnico_id: document.getElementById('os-tecnico').value || null,
    descricao_problema: document.getElementById('os-descricao').value
  };
  await fetch(`${API}/os`, { method: 'POST', headers: headersAuth(), body: JSON.stringify(body) });
  e.target.reset();
  carregarOS();
});

async function atualizarStatusOS(id, status) {
  await fetch(`${API}/os/${id}/status`, {
    method: 'PATCH',
    headers: headersAuth(),
    body: JSON.stringify({ status })
  });
  carregarOS();
}

// RELATÓRIOS
document.getElementById('form-filtro').addEventListener('submit', (e) => {
  e.preventDefault();
  const params = new URLSearchParams();
  const status = document.getElementById('filtro-status').value;
  const tecnico = document.getElementById('filtro-tecnico').value;
  const inicio = document.getElementById('filtro-inicio').value;
  const fim = document.getElementById('filtro-fim').value;

  if (status) params.append('status', status);
  if (tecnico) params.append('tecnico_id', tecnico);
  if (inicio) params.append('data_inicio', inicio);
  if (fim) params.append('data_fim', fim);

  const qs = params.toString() ? `?${params.toString()}` : '';
  carregarOS(qs);
});

if (token && usuarioLogado) {
  iniciarPainel();
}