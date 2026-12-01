const { app, BrowserWindow, globalShortcut, Menu, shell } = require('electron');
const path = require('path');

// ===== CẤU HÌNH CHÍNH =====
const APP_URL = 'https://up.cts6.com/apph5/#/';
const GEMINI_URL = 'https://gemini.google.com/';
const YOUTUBE_URL = 'https://www.youtube.com/';
const TIKTOK_URL = 'https://www.tiktok.com/';
const SPEEDTEST_URL = 'https://www.speedtest.net/';

const WINDOW_WIDTH = 1366;
const WINDOW_HEIGHT = 820;
const GEMINI_DRAWER_WIDTH = 430;
const DEFAULT_ZOOM = 1.0;

// activeDrawer: null | 'gemini' | 'youtube' | 'tiktok' | 'speedtest'
let activeDrawer = null;
let isAlwaysOnTop = false;
let showShortcutsHint = false;
let isToolbarHidden = false;
// ===========================

let mainWindow;

const DICTIONARY = [
  // Cụm dài & đặc thù Cloud Gaming / Hàng chờ / Gói
  ['Play now on all devices', 'Chơi ngay trên mọi thiết bị'],
  ['Play all games now', 'Chơi ngay tất cả trò chơi'],
  ['Play all day', 'Chơi ngay cả ngày'],
  ['Waiting in queue', 'Đang chờ trong hàng chờ'],
  ['Queue position', 'Vị trí hàng chờ'],
  ['Estimated wait time', 'Thời gian chờ dự kiến'],
  ['Priority queue', 'Hàng chờ ưu tiên'],
  ['Express queue', 'Hàng chờ nhanh'],
  ['Express time', 'Thời gian nhanh'],
  ['Universal pass', 'Gói dùng chung'],
  ['Daily pass', 'Gói ngày'],
  ['Weekly pass', 'Gói tuần'],
  ['Monthly pass', 'Gói tháng'],
  ['Free trial', 'Dùng thử miễn phí'],
  ['Out of time', 'Đã hết thời gian'],
  ['Time expired', 'Hết thời gian sử dụng'],
  ['Insufficient balance', 'Không đủ số dư'],
  ['Not enough coins', 'Không đủ xu'],
  ['Insufficient coins', 'Không đủ xu'],
  ['Recharge now', 'Nạp tiền ngay'],
  ['Top up now', 'Nạp tiền ngay'],
  ['Get coins', 'Nhận xu'],
  ['Free coins', 'Xu miễn phí'],
  ['Daily check-in', 'Điểm danh mỗi ngày'],
  ['Check in', 'Điểm danh'],
  ['Sign in with Google', 'Đăng nhập bằng Google'],
  ['Log in with Google', 'Đăng nhập bằng Google'],
  ['Game library', 'Thư viện game'],
  ['My games', 'Game của tôi'],
  ['Recent games', 'Game chơi gần đây'],
  ['Favorite games', 'Game yêu thích'],
  ['All games', 'Tất cả trò chơi'],
  ['Hot games', 'Game hot'],
  ['New games', 'Game mới'],
  ['Cloud save', 'Lưu đám mây'],
  ['Controller', 'Tay cầm'],
  ['Keyboard & Mouse', 'Bàn phím & Chuột'],
  ['Touch controls', 'Điều khiển cảm ứng'],
  ['Screen resolution', 'Độ phân giải màn hình'],
  ['Frame rate', 'Tốc độ khung hình'],
  ['Network quality', 'Chất lượng mạng'],
  ['High ping', 'Ping cao'],
  ['Reconnecting...', 'Đang kết nối lại...'],
  ['Reconnecting', 'Đang kết nối lại'],
  ['Session ended', 'Phiên chơi đã kết thúc'],
  ['End session', 'Kết thúc phiên'],
  ['Extend time', 'Gia hạn thời gian'],
  ['Add time', 'Thêm thời gian'],
  ['Gift code', 'Mã quà tặng'],
  ['Redeem code', 'Đổi mã quà tặng'],
  ['Invite friends', 'Mời bạn bè'],
  ['Copy link', 'Sao chép liên kết'],
  ['Link copied', 'Đã sao chép liên kết'],
  ['Terms and conditions', 'Điều khoản và điều kiện'],
  ['Privacy policy', 'Chính sách bảo mật'],
  ['User agreement', 'Thỏa thuận người dùng'],
  ['Customer service', 'Chăm sóc khách hàng'],
  ['Online support', 'Hỗ trợ trực tuyến'],
  ['System notice', 'Thông báo hệ thống'],
  ['Announcement', 'Thông báo'],

  // Cụm trung bình & từ đơn (EN / PT / ES)
  ['PC na nuvem', 'PC Đám Mây'],
  ['PC en la nube', 'PC Đám Mây'],
  ['Cloud PC', 'PC Đám Mây'],
  ['Cloud Gaming', 'Chơi Game Đám Mây'],
  ['EA Sports FC 27', 'EA Thể thao FC 27'],
  ['Buscar jogos', 'Tìm trò chơi...'],
  ['Search games', 'Tìm trò chơi...'],
  ['Pesquisar jogos', 'Tìm trò chơi...'],
  ['Pesquisar', 'Tìm kiếm'],
  ['Buscar', 'Tìm kiếm'],
  ['Search', 'Tìm kiếm'],
  ['Início', 'Trang chủ'],
  ['Inicio', 'Trang chủ'],
  ['Home', 'Trang chủ'],
  ['Jogos', 'Trò chơi'],
  ['Juegos', 'Trò chơi'],
  ['Games', 'Trò chơi'],
  ['Game', 'Trò chơi'],
  ['Biblioteca', 'Thư viện'],
  ['Library', 'Thư viện'],
  ['Favoritos', 'Yêu thích'],
  ['Favorites', 'Yêu thích'],
  ['Favorite', 'Yêu thích'],
  ['Recentes', 'Gần đây'],
  ['Recent', 'Gần đây'],
  ['Compartilhar', 'Chia sẻ'],
  ['Compartir', 'Chia sẻ'],
  ['Compart', 'Chia sẻ'],
  ['Share', 'Chia sẻ'],
  ['Meus', 'Của tôi'],
  ['Mío', 'Của tôi'],
  ['Mine', 'Của tôi'],
  ['Perfil', 'Hồ sơ'],
  ['Profile', 'Hồ sơ'],
  ['Conta', 'Tài khoản'],
  ['Cuenta', 'Tài khoản'],
  ['Account', 'Tài khoản'],
  ['Convert', 'Quy đổi'],
  ['Benefits', 'Quyền lợi'],
  ['Benefit', 'Quyền lợi'],
  ['Mundo Aberto', 'Thế giới mở'],
  ['Open World', 'Thế giới mở'],
  ['Jogo Single', 'Chơi đơn'],
  ['Single Player', 'Chơi đơn'],
  ['Singleplayer', 'Chơi đơn'],
  ['Single', 'Chơi đơn'],
  ['Multijogador', 'Nhiều người chơi'],
  ['Multiplayer', 'Nhiều người chơi'],
  ['Sobrevivência', 'Sinh tồn'],
  ['Supervivencia', 'Sinh tồn'],
  ['Survival', 'Sinh tồn'],
  ['Ação', 'Hành động'],
  ['Acción', 'Hành động'],
  ['Action', 'Hành động'],
  ['Aventura', 'Phiêu lưu'],
  ['Adventure', 'Phiêu lưu'],
  ['Corrida', 'Đua xe'],
  ['Carreras', 'Đua xe'],
  ['Racing', 'Đua xe'],
  ['Esportes', 'Thể thao'],
  ['Deportes', 'Thể thao'],
  ['Sports', 'Thể thao'],
  ['Sport', 'Thể thao'],
  ['Estratégia', 'Chiến thuật'],
  ['Estrategia', 'Chiến thuật'],
  ['Strategy', 'Chiến thuật'],
  ['Simulação', 'Mô phỏng'],
  ['Simulación', 'Mô phỏng'],
  ['Simulation', 'Mô phỏng'],
  ['Shooting', 'Bắn súng'],
  ['Gunfight', 'Đấu súng'],
  ['Fighting', 'Đối kháng'],
  ['Horror', 'Kinh dị'],
  ['Puzzle', 'Giải đố'],
  ['Casual', 'Giải trí'],
  ['Tiro', 'Bắn súng'],
  ['Shooter', 'Bắn súng'],
  ['RPG', 'Nhập vai'],
  ['Popular', 'Phổ biến'],
  ['Populares', 'Phổ biến'],
  ['Recomendados', 'Đề xuất'],
  ['Recommended', 'Đề xuất'],
  ['Novos', 'Mới nhất'],
  ['New', 'Mới'],
  ['Grátis', 'Miễn phí'],
  ['Gratis', 'Miễn phí'],
  ['Free', 'Miễn phí'],
  ['Versões', 'Phiên bản'],
  ['Versiones', 'Phiên bản'],
  ['Versão', 'Phiên bản'],
  ['Versions', 'Phiên bản'],
  ['Version', 'Phiên bản'],
  ['Rápido', 'Nhanh'],
  ['Fast', 'Nhanh'],
  ['Iniciar jogo', 'Vào game'],
  ['Iniciar', 'Bắt đầu'],
  ['Start game', 'Vào game'],
  ['Start', 'Bắt đầu'],
  ['Jogar agora', 'Chơi ngay'],
  ['Jugar ahora', 'Chơi ngay'],
  ['Jogar', 'Chơi ngay'],
  ['Jugar', 'Chơi ngay'],
  ['Play now', 'Chơi ngay'],
  ['Play', 'Chơi ngay'],
  ['Continuar', 'Tiếp tục'],
  ['Continue', 'Tiếp tục'],
  ['Fila de espera', 'Hàng chờ'],
  ['Na fila', 'Đang xếp hàng'],
  ['Fila', 'Hàng chờ'],
  ['Cola', 'Hàng chờ'],
  ['Queue', 'Hàng chờ'],
  ['Servidor', 'Máy chủ'],
  ['Server', 'Máy chủ'],
  ['Região', 'Khu vực'],
  ['Region', 'Khu vực'],
  ['Latência', 'Độ trễ'],
  ['Latency', 'Độ trễ'],
  ['Conectando...', 'Đang kết nối...'],
  ['Conectando', 'Đang kết nối'],
  ['Connecting...', 'Đang kết nối...'],
  ['Connecting', 'Đang kết nối'],
  ['Carregando...', 'Đang tải...'],
  ['Cargando...', 'Đang tải...'],
  ['Carregando', 'Đang tải...'],
  ['Loading...', 'Đang tải...'],
  ['Loading', 'Đang tải...'],
  ['Desconectar', 'Ngắt kết nối'],
  ['Disconnect', 'Ngắt kết nối'],
  ['Sair do jogo', 'Thoát game'],
  ['Exit game', 'Thoát game'],
  ['Exit', 'Thoát'],
  ['Recarregar saldo', 'Nạp tiền'],
  ['Recargar saldo', 'Nạp tiền'],
  ['Recarregar', 'Nạp tiền'],
  ['Recargar', 'Nạp tiền'],
  ['Top up', 'Nạp tiền'],
  ['Recharge', 'Nạp tiền'],
  ['Deposit', 'Nạp tiền'],
  ['Comprar agora', 'Mua ngay'],
  ['Buy now', 'Mua ngay'],
  ['Comprar', 'Mua ngay'],
  ['Buy', 'Mua ngay'],
  ['Pagar agora', 'Thanh toán ngay'],
  ['Pay now', 'Thanh toán ngay'],
  ['Pagamento', 'Thanh toán'],
  ['Pago', 'Thanh toán'],
  ['Payment', 'Thanh toán'],
  ['Checkout', 'Thanh toán'],
  ['Método de pagamento', 'Phương thức thanh toán'],
  ['Payment method', 'Phương thức thanh toán'],
  ['Histórico de pedidos', 'Lịch sử giao dịch'],
  ['Histórico', 'Lịch sử'],
  ['History', 'Lịch sử'],
  ['Pedidos', 'Đơn hàng'],
  ['Orders', 'Đơn hàng'],
  ['Order', 'Đơn hàng'],
  ['Saldo atual', 'Số dư hiện tại'],
  ['Saldo', 'Số dư'],
  ['Balance', 'Số dư'],
  ['Moedas', 'Xu'],
  ['Monedas', 'Xu'],
  ['Coins', 'Xu'],
  ['Coin', 'Xu'],
  ['Pontos', 'Điểm'],
  ['Points', 'Điểm'],
  ['Point', 'Điểm'],
  ['Pacote', 'Gói'],
  ['Plano', 'Gói'],
  ['Plan', 'Gói'],
  ['Package', 'Gói'],
  ['Assinatura', 'Đăng ký gói'],
  ['Subscription', 'Đăng ký gói'],
  ['Tempo restante', 'Thời gian còn lại'],
  ['Remaining time', 'Thời gian còn lại'],
  ['Remaining', 'Còn lại'],
  ['Tempo', 'Thời gian'],
  ['Tiempo', 'Thời gian'],
  ['Time', 'Thời gian'],
  ['Horas', 'Giờ'],
  ['Hora', 'Giờ'],
  ['Hours', 'Giờ'],
  ['Hour', 'Giờ'],
  ['Minutos', 'Phút'],
  ['Minuto', 'Phút'],
  ['Minutes', 'Phút'],
  ['Minute', 'Phút'],
  ['Segundos', 'Giây'],
  ['Seconds', 'Giây'],
  ['Second', 'Giây'],
  ['Dias', 'Ngày'],
  ['Days', 'Ngày'],
  ['Day', 'Ngày'],
  ['Fazer login', 'Đăng nhập'],
  ['Iniciar sessão', 'Đăng nhập'],
  ['Iniciar sesión', 'Đăng nhập'],
  ['Entrar', 'Đăng nhập'],
  ['Login', 'Đăng nhập'],
  ['Log in', 'Đăng nhập'],
  ['Sign in', 'Đăng nhập'],
  ['Cadastrar', 'Đăng ký'],
  ['Registrar', 'Đăng ký'],
  ['Register', 'Đăng ký'],
  ['Sign up', 'Đăng ký'],
  ['Sair', 'Đăng xuất'],
  ['Cerrar sesión', 'Đăng xuất'],
  ['Logout', 'Đăng xuất'],
  ['Log out', 'Đăng xuất'],
  ['Configurações', 'Cài đặt'],
  ['Configuración', 'Cài đặt'],
  ['Settings', 'Cài đặt'],
  ['Setting', 'Cài đặt'],
  ['Idioma', 'Ngôn ngữ'],
  ['Language', 'Ngôn ngữ'],
  ['Ajuda', 'Trợ giúp'],
  ['Ayuda', 'Trợ giúp'],
  ['Help', 'Trợ giúp'],
  ['Suporte', 'Hỗ trợ'],
  ['Soporte', 'Hỗ trợ'],
  ['Support', 'Hỗ trợ'],
  ['Sobre', 'Giới thiệu'],
  ['About', 'Giới thiệu'],
  ['Termos de uso', 'Điều khoản sử dụng'],
  ['Terms of use', 'Điều khoản sử dụng'],
  ['Política de privacidade', 'Chính sách bảo mật'],
  ['Privacy policy', 'Chính sách bảo mật'],
  ['Confirmar', 'Xác nhận'],
  ['Confirm', 'Xác nhận'],
  ['Cancelar', 'Hủy'],
  ['Cancel', 'Hủy'],
  ['Fechar', 'Đóng'],
  ['Cerrar', 'Đóng'],
  ['Close', 'Đóng'],
  ['Voltar', 'Quay lại'],
  ['Volver', 'Quay lại'],
  ['Back', 'Quay lại'],
  ['Próximo', 'Tiếp theo'],
  ['Siguiente', 'Tiếp theo'],
  ['Next', 'Tiếp theo'],
  ['Salvar', 'Lưu'],
  ['Guardar', 'Lưu'],
  ['Save', 'Lưu'],
  ['Editar', 'Chỉnh sửa'],
  ['Edit', 'Chỉnh sửa'],
  ['Excluir', 'Xóa'],
  ['Eliminar', 'Xóa'],
  ['Delete', 'Xóa'],
  ['Atualizar', 'Cập nhật'],
  ['Update', 'Cập nhật'],
  ['Copiar', 'Sao chép'],
  ['Copy', 'Sao chép'],
  ['Copiado', 'Đã sao chép'],
  ['Copied', 'Đã sao chép'],
  ['Sucesso', 'Thành công'],
  ['Success', 'Thành công'],
  ['Erro', 'Lỗi'],
  ['Error', 'Lỗi'],
  ['Aviso', 'Thông báo'],
  ['Notice', 'Thông báo'],
  ['Detalhes', 'Chi tiết'],
  ['Details', 'Chi tiết'],
  ['Detail', 'Chi tiết'],
  ['Mais', 'Xem thêm'],
  ['More', 'Xem thêm'],
  ['Tudo', 'Tất cả'],
  ['Todo', 'Tất cả'],
  ['All', 'Tất cả'],
  ['Nenhum dado', 'Không có dữ liệu'],
  ['Sem dados', 'Không có dữ liệu'],
  ['No data', 'Không có dữ liệu'],
  ['VIP', 'VIP'],
  ['SVIP', 'SVIP'],
];

const SORTED_DICTIONARY = [...DICTIONARY].sort((a, b) => b[0].length - a[0].length);

function toggleAlwaysOnTop() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  isAlwaysOnTop = !isAlwaysOnTop;
  mainWindow.setAlwaysOnTop(isAlwaysOnTop);
  applyEnhancements();
}

function toggleDrawer(target) {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  activeDrawer = activeDrawer === target ? null : target;
  applyEnhancements();
}

function toggleShortcutsHint() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  showShortcutsHint = !showShortcutsHint;
  applyEnhancements();
}

function toggleToolbarVisibility() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  isToolbarHidden = !isToolbarHidden;
  if (isToolbarHidden) showShortcutsHint = false;
  applyEnhancements();
}

function goHomeApp() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.loadURL(APP_URL);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,
    minWidth: 520,
    minHeight: 540,
    backgroundColor: '#121212',
    autoHideMenuBar: true,
    title: 'UppGame - Tiếng Việt',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
      zoomFactor: DEFAULT_ZOOM,
    },
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadURL(APP_URL);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const popup = new BrowserWindow({
        width: 540,
        height: 760,
        parent: mainWindow,
        autoHideMenuBar: true,
        backgroundColor: '#181818',
        webPreferences: {
          contextIsolation: true,
          nodeIntegration: false,
        },
      });
      popup.loadURL(url);
      return { action: 'deny' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  const syncPage = () => applyEnhancements();
  mainWindow.webContents.on('did-finish-load', syncPage);
  mainWindow.webContents.on('did-navigate', syncPage);
  mainWindow.webContents.on('did-navigate-in-page', syncPage);

  globalShortcut.register('F5', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.reload();
  });
  globalShortcut.register('CommandOrControl+R', () => {
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.reload();
  });
  globalShortcut.register('Alt+Left', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.webContents.navigationHistory.canGoBack()) {
      mainWindow.webContents.navigationHistory.goBack();
    } else {
      mainWindow.loadURL(APP_URL);
    }
  });
  globalShortcut.register('CommandOrControl+Shift+G', toggleAlwaysOnTop);
  globalShortcut.register('CommandOrControl+Shift+A', () => toggleDrawer('gemini'));
  globalShortcut.register('CommandOrControl+Shift+Y', () => toggleDrawer('youtube'));
  globalShortcut.register('CommandOrControl+Shift+T', () => toggleDrawer('tiktok'));
  globalShortcut.register('CommandOrControl+Shift+S', () => toggleDrawer('speedtest'));
  globalShortcut.register('CommandOrControl+Shift+H', toggleToolbarVisibility);
}

function applyEnhancements() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const wc = mainWindow.webContents;

  wc.setZoomFactor(DEFAULT_ZOOM);

  const isHalfSplit =
    activeDrawer === 'youtube' ||
    activeDrawer === 'tiktok' ||
    activeDrawer === 'speedtest';
  const isGemini = activeDrawer === 'gemini';
  const drawerCssWidth = isHalfSplit ? '50vw' : `${GEMINI_DRAWER_WIDTH}px`;
  const appCssWidth = isHalfSplit
    ? '50vw'
    : isGemini
      ? `calc(100% - ${GEMINI_DRAWER_WIDTH}px)`
      : '100%';

  wc.insertCSS(`
    html, body {
      margin: 0 !important;
      padding: 0 !important;
    }
    body.upp-drawer-open {
      width: ${appCssWidth} !important;
      max-width: ${appCssWidth} !important;
      margin-right: ${drawerCssWidth} !important;
      box-sizing: border-box !important;
    }
    @keyframes uppSplashPulse {
      0% { opacity: 0; transform: scale(0.92) translateY(8px); letter-spacing: 6px; }
      50% { opacity: 1; transform: scale(1.03) translateY(0); letter-spacing: 12px; }
      100% { opacity: 1; transform: scale(1) translateY(0); letter-spacing: 10px; }
    }
    @keyframes uppSplashSweep {
      0% { transform: translateX(-140%) skewX(-24deg); }
      100% { transform: translateX(240%) skewX(-24deg); }
    }
    #upp-splash {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(circle at 50% 45%, rgba(132, 204, 22, 0.16), transparent 55%),
        linear-gradient(135deg, #0b0d12 0%, #121620 55%, #0a0c10 100%);
      overflow: hidden;
      cursor: pointer;
      opacity: 1;
      transition: opacity 0.45s ease, visibility 0.45s ease;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    #upp-splash.upp-splash-hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    #upp-splash::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size: 36px 36px;
      pointer-events: none;
    }
    #upp-splash .upp-splash-sweep {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 34%;
      background: linear-gradient(90deg, transparent, rgba(190, 242, 100, 0.16), transparent);
      animation: uppSplashSweep 1.65s ease-in-out forwards;
      pointer-events: none;
    }
    #upp-splash .upp-splash-logo {
      position: relative;
      font-size: clamp(32px, 6vw, 64px);
      font-weight: 900;
      color: #ffffff;
      text-shadow:
        0 0 18px rgba(132, 204, 22, 0.55),
        0 0 42px rgba(34, 211, 238, 0.25);
      animation: uppSplashPulse 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      user-select: none;
    }
    #upp-splash .upp-splash-logo span {
      color: #bef264;
    }
    #upp-splash .upp-splash-sub {
      position: relative;
      margin-top: 12px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: rgba(226, 232, 240, 0.75);
    }
    #upp-toolbar {
      position: fixed;
      top: 28px;
      left: 18px;
      z-index: 2147483646;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      pointer-events: auto;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    .upp-btn {
      background: rgba(18, 18, 22, 0.94);
      color: #ffffff;
      border: 1.5px solid rgba(255, 255, 255, 0.28);
      border-radius: 16px;
      padding: 10px 18px;
      font-size: 15px;
      font-weight: 700;
      line-height: 1.2;
      cursor: pointer;
      backdrop-filter: blur(6px);
      box-shadow: 0 5px 16px rgba(0, 0, 0, 0.45);
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .upp-btn:hover {
      background: rgba(46, 46, 58, 0.98);
    }
    .upp-btn:active {
      transform: scale(0.97);
    }
    .upp-btn.active {
      border-color: #84cc16;
      color: #bef264;
    }
    .upp-icon-btn {
      padding: 10px 14px;
      font-size: 16px;
    }
    .upp-dot-btn {
      width: 34px;
      height: 34px;
      padding: 0;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(10, 10, 14, 0.92);
      color: #bef264;
      border-color: rgba(255, 255, 255, 0.35);
      font-size: 14px;
    }
    #upp-shortcuts-panel {
      position: fixed;
      top: 82px;
      left: 18px;
      z-index: 2147483646;
      background: rgba(18, 18, 24, 0.96);
      color: #f3f4f6;
      border: 1.5px solid rgba(255, 255, 255, 0.24);
      border-radius: 16px;
      padding: 14px 18px;
      font-size: 14px;
      line-height: 1.65;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(8px);
      min-width: 260px;
    }
    #upp-shortcuts-panel .upp-sc-title {
      font-weight: 700;
      font-size: 15px;
      color: #bef264;
      margin-bottom: 6px;
    }
    #upp-shortcuts-panel kbd {
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 6px;
      padding: 1px 6px;
      font-size: 12px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      color: #ffffff;
    }
    #upp-side-drawer {
      position: fixed;
      top: 0;
      right: 0;
      width: ${drawerCssWidth};
      height: 100vh;
      background: #141418;
      border-left: 1px solid rgba(255, 255, 255, 0.16);
      z-index: 2147483645;
      display: flex;
      flex-direction: column;
      box-shadow: -8px 0 24px rgba(0, 0, 0, 0.5);
    }
    #upp-side-header {
      height: 46px;
      padding: 0 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #1c1c22;
      color: #f3f4f6;
      font-size: 14px;
      font-weight: 600;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    #upp-side-webview {
      flex: 1;
      width: 100%;
      height: 100%;
      border: none;
    }
  `).catch(() => {});

  const drawerConfig = activeDrawer === 'gemini'
    ? { mode: 'gemini', title: 'Trợ lý Gemini', url: GEMINI_URL }
    : activeDrawer === 'youtube'
      ? { mode: 'youtube', title: 'YouTube (50% màn hình)', url: YOUTUBE_URL }
      : activeDrawer === 'tiktok'
        ? { mode: 'tiktok', title: 'TikTok (50% màn hình)', url: TIKTOK_URL }
        : activeDrawer === 'speedtest'
          ? { mode: 'speedtest', title: 'Speedtest (50% màn hình)', url: SPEEDTEST_URL }
          : null;

  wc.executeJavaScript(`
    (() => {
      const dict = ${JSON.stringify(SORTED_DICTIONARY)};
      const homeUrl = ${JSON.stringify(APP_URL)};
      const pinned = ${JSON.stringify(isAlwaysOnTop)};
      const activeMode = ${JSON.stringify(activeDrawer)};
      const drawerCfg = ${JSON.stringify(drawerConfig)};
      const shortcutsOpen = ${JSON.stringify(showShortcutsHint)};
      const toolbarHidden = ${JSON.stringify(isToolbarHidden)};

      if (!window.__uppSplashPlayed && document.body && !document.getElementById('upp-splash')) {
        window.__uppSplashPlayed = true;
        const splash = document.createElement('div');
        splash.id = 'upp-splash';
        splash.innerHTML = \`
          <div class="upp-splash-sweep"></div>
          <div class="upp-splash-logo">RDR<span>ENHANCED</span></div>
          <div class="upp-splash-sub">UppGame Cloud Launcher</div>
        \`;
        const dismissSplash = () => {
          splash.classList.add('upp-splash-hide');
          setTimeout(() => splash.remove(), 480);
        };
        splash.addEventListener('click', dismissSplash);
        document.body.appendChild(splash);
        setTimeout(dismissSplash, 1750);
      }

      function escapeRegex(s) {
        return s.replace(/[.*+?^$\{\}()|[\\]\\\\]/g, '\\\\$&');
      }

      const compiledRules = dict.map(([src, vi]) => ({
        regex: new RegExp(escapeRegex(src), 'gi'),
        vi,
      }));

      const dynamicRules = [
        [/(\\d+)\\s*(coins?|moedas?|monedas?)/gi, '$1 Xu'],
        [/(\\d+)\\s*(mins?|minutes?|minutos?)/gi, '$1 phút'],
        [/(\\d+)\\s*(hrs?|hours?|horas?)/gi, '$1 giờ'],
        [/(\\d+)\\s*(days?|dias?|días?)/gi, '$1 ngày'],
      ];

      function translateOnce(str) {
        let out = str;
        for (const [regex, rep] of dynamicRules) {
          out = out.replace(regex, rep);
        }
        for (const rule of compiledRules) {
          out = out.replace(rule.regex, rule.vi);
        }
        return out;
      }

      function translateText(str) {
        if (!str || typeof str !== 'string') return str;
        let out = translateOnce(str);
        if (out !== str) {
          out = translateOnce(out);
        }
        return out;
      }

      function translateTree(root) {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
          if (
            node.parentElement &&
            (
              node.parentElement.closest('#upp-toolbar') ||
              node.parentElement.closest('#upp-side-drawer') ||
              node.parentElement.closest('#upp-shortcuts-panel') ||
              node.parentElement.closest('#upp-splash')
            )
          ) {
            continue;
          }
          const nextVal = translateText(node.nodeValue);
          if (nextVal !== node.nodeValue) {
            node.nodeValue = nextVal;
          }
        }
        const elements = root.querySelectorAll
          ? root.querySelectorAll('input[placeholder], textarea[placeholder], [title], [aria-label], img[alt]')
          : [];
        for (const el of elements) {
          if (
            el.closest &&
            (
              el.closest('#upp-toolbar') ||
              el.closest('#upp-side-drawer') ||
              el.closest('#upp-shortcuts-panel') ||
              el.closest('#upp-splash')
            )
          ) continue;
          if (typeof el.placeholder === 'string') {
            const nextPh = translateText(el.placeholder);
            if (nextPh !== el.placeholder) el.placeholder = nextPh;
          }
          if (el.hasAttribute('title')) {
            const nextTitle = translateText(el.getAttribute('title'));
            if (nextTitle !== el.getAttribute('title')) el.setAttribute('title', nextTitle);
          }
          if (el.hasAttribute('aria-label')) {
            const nextLabel = translateText(el.getAttribute('aria-label'));
            if (nextLabel !== el.getAttribute('aria-label')) el.setAttribute('aria-label', nextLabel);
          }
          if (el.hasAttribute('alt')) {
            const nextAlt = translateText(el.getAttribute('alt'));
            if (nextAlt !== el.getAttribute('alt')) el.setAttribute('alt', nextAlt);
          }
        }
      }

      if (document.body) {
        translateTree(document.body);
      }

      if (!window.__uppObserverInstalled && document.body) {
        window.__uppObserverInstalled = true;
        let timer = null;
        const observer = new MutationObserver(() => {
          clearTimeout(timer);
          timer = setTimeout(() => translateTree(document.body), 220);
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }

      let bar = document.getElementById('upp-toolbar');
      if (!bar && document.body) {
        bar = document.createElement('div');
        bar.id = 'upp-toolbar';
        document.body.appendChild(bar);
      }

      if (bar) {
        bar.innerHTML = '';

        const eyeBtn = document.createElement('button');
        eyeBtn.type = 'button';
        eyeBtn.className = toolbarHidden
          ? 'upp-btn upp-dot-btn active'
          : 'upp-btn upp-icon-btn';
        eyeBtn.textContent = toolbarHidden ? '●' : '👁';
        eyeBtn.title = toolbarHidden ? 'Hiện thanh công cụ (Ctrl+Shift+H)' : 'Ẩn thanh công cụ (Ctrl+Shift+H)';
        eyeBtn.setAttribute('aria-label', toolbarHidden ? 'Hiện thanh công cụ' : 'Ẩn thanh công cụ');
        eyeBtn.onclick = () => {
          document.title = toolbarHidden ? 'UPP_BAR_SHOW' : 'UPP_BAR_HIDE';
        };
        bar.appendChild(eyeBtn);

        if (!toolbarHidden) {
          const backBtn = document.createElement('button');
          backBtn.type = 'button';
          backBtn.className = 'upp-btn';
          backBtn.textContent = '← Về app';
          backBtn.onclick = () => {
            const beforeHref = window.location.href;
            if (window.history.length > 1) {
              window.history.back();
              setTimeout(() => {
                if (window.location.href === beforeHref && window.location.href !== homeUrl) {
                  window.location.href = homeUrl;
                  window.location.reload();
                }
              }, 180);
            } else {
              window.location.href = homeUrl;
            }
          };
          bar.appendChild(backBtn);

          const reloadBtn = document.createElement('button');
          reloadBtn.type = 'button';
          reloadBtn.className = 'upp-btn';
          reloadBtn.textContent = 'Tải lại';
          reloadBtn.onclick = () => window.location.reload();
          bar.appendChild(reloadBtn);

          const pinBtn = document.createElement('button');
          pinBtn.type = 'button';
          pinBtn.className = 'upp-btn' + (pinned ? ' active' : '');
          pinBtn.textContent = pinned ? 'Đã ghim' : 'Ghim';
          pinBtn.onclick = () => {
            document.title = pinned ? 'UPP_PIN_OFF' : 'UPP_PIN_ON';
          };
          bar.appendChild(pinBtn);

          const geminiOpen = activeMode === 'gemini';
          const geminiBtn = document.createElement('button');
          geminiBtn.type = 'button';
          geminiBtn.className = 'upp-btn' + (geminiOpen ? ' active' : '');
          geminiBtn.textContent = geminiOpen ? 'Đóng Gemini' : 'Mở Gemini';
          geminiBtn.onclick = () => {
            document.title = geminiOpen ? 'UPP_DRAWER_NONE' : 'UPP_DRAWER_GEMINI';
          };
          bar.appendChild(geminiBtn);

          const ytOpen = activeMode === 'youtube';
          const ytBtn = document.createElement('button');
          ytBtn.type = 'button';
          ytBtn.className = 'upp-btn' + (ytOpen ? ' active' : '');
          ytBtn.textContent = ytOpen ? 'Đóng YouTube' : 'YouTube';
          ytBtn.onclick = () => {
            document.title = ytOpen ? 'UPP_DRAWER_NONE' : 'UPP_DRAWER_YOUTUBE';
          };
          bar.appendChild(ytBtn);

          const ttOpen = activeMode === 'tiktok';
          const ttBtn = document.createElement('button');
          ttBtn.type = 'button';
          ttBtn.className = 'upp-btn' + (ttOpen ? ' active' : '');
          ttBtn.textContent = ttOpen ? 'Đóng TikTok' : 'TikTok';
          ttBtn.onclick = () => {
            document.title = ttOpen ? 'UPP_DRAWER_NONE' : 'UPP_DRAWER_TIKTOK';
          };
          bar.appendChild(ttBtn);

          const stOpen = activeMode === 'speedtest';
          const stBtn = document.createElement('button');
          stBtn.type = 'button';
          stBtn.className = 'upp-btn' + (stOpen ? ' active' : '');
          stBtn.textContent = stOpen ? 'Đóng Speedtest' : 'Speedtest';
          stBtn.onclick = () => {
            document.title = stOpen ? 'UPP_DRAWER_NONE' : 'UPP_DRAWER_SPEEDTEST';
          };
          bar.appendChild(stBtn);

          const keyBtn = document.createElement('button');
          keyBtn.type = 'button';
          keyBtn.className = 'upp-btn upp-icon-btn' + (shortcutsOpen ? ' active' : '');
          keyBtn.textContent = '⌨';
          keyBtn.title = 'Ẩn/hiện phím tắt';
          keyBtn.setAttribute('aria-label', 'Ẩn hoặc hiện danh sách phím tắt');
          keyBtn.onclick = () => {
            document.title = shortcutsOpen ? 'UPP_SHORTCUTS_OFF' : 'UPP_SHORTCUTS_ON';
          };
          bar.appendChild(keyBtn);
        }
      }

      let panel = document.getElementById('upp-shortcuts-panel');
      if (shortcutsOpen && !toolbarHidden && document.body) {
        if (!panel) {
          panel = document.createElement('div');
          panel.id = 'upp-shortcuts-panel';
          panel.innerHTML = \`
            <div class="upp-sc-title">Phím tắt nhanh</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>G</kbd> : Ghim cửa sổ</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>A</kbd> : Gemini</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Y</kbd> : YouTube</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> : TikTok</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> : Speedtest</div>
            <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> : Ẩn/hiện thanh nút</div>
            <div><kbd>F5</kbd> / <kbd>Ctrl</kbd> + <kbd>R</kbd> : Tải lại</div>
          \`;
          document.body.appendChild(panel);
        }
      } else if (panel) {
        panel.remove();
      }

      let drawer = document.getElementById('upp-side-drawer');
      if (drawer && drawer.dataset.mode !== (drawerCfg ? drawerCfg.mode : '')) {
        drawer.remove();
        drawer = null;
      }

      if (drawerCfg && document.body) {
        document.body.classList.add('upp-drawer-open');
        if (!drawer) {
          drawer = document.createElement('div');
          drawer.id = 'upp-side-drawer';
          drawer.dataset.mode = drawerCfg.mode;

          const header = document.createElement('div');
          header.id = 'upp-side-header';

          const titleEl = document.createElement('span');
          titleEl.textContent = drawerCfg.title;

          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.textContent = '✕';
          closeBtn.style.cssText =
            'background:transparent;color:#f3f4f6;border:none;font-size:16px;cursor:pointer;padding:4px 8px;';
          closeBtn.onclick = () => {
            document.title = 'UPP_DRAWER_NONE';
          };

          header.appendChild(titleEl);
          header.appendChild(closeBtn);

          const webview = document.createElement('webview');
          webview.id = 'upp-side-webview';
          webview.src = drawerCfg.url;
          webview.setAttribute('allowpopups', '');

          drawer.appendChild(header);
          drawer.appendChild(webview);
          document.body.appendChild(drawer);
        }
      } else {
        document.body.classList.remove('upp-drawer-open');
        if (drawer) drawer.remove();
      }
    })();
  `).catch(() => {});
}

app.whenReady().then(() => {
  createWindow();

  mainWindow.webContents.on('page-title-updated', (event, title) => {
    if (!title.startsWith('UPP_')) return;
    event.preventDefault();

    if (title === 'UPP_BAR_HIDE') {
      isToolbarHidden = true;
      showShortcutsHint = false;
      applyEnhancements();
    } else if (title === 'UPP_BAR_SHOW') {
      isToolbarHidden = false;
      applyEnhancements();
    } else if (title === 'UPP_PIN_ON') {
      isAlwaysOnTop = true;
      mainWindow.setAlwaysOnTop(true);
      applyEnhancements();
    } else if (title === 'UPP_PIN_OFF') {
      isAlwaysOnTop = false;
      mainWindow.setAlwaysOnTop(false);
      applyEnhancements();
    } else if (title === 'UPP_DRAWER_NONE') {
      activeDrawer = null;
      applyEnhancements();
    } else if (title === 'UPP_DRAWER_GEMINI') {
      activeDrawer = 'gemini';
      applyEnhancements();
    } else if (title === 'UPP_DRAWER_YOUTUBE') {
      activeDrawer = 'youtube';
      applyEnhancements();
    } else if (title === 'UPP_DRAWER_TIKTOK') {
      activeDrawer = 'tiktok';
      applyEnhancements();
    } else if (title === 'UPP_DRAWER_SPEEDTEST') {
      activeDrawer = 'speedtest';
      applyEnhancements();
    } else if (title === 'UPP_SHORTCUTS_ON') {
      showShortcutsHint = true;
      applyEnhancements();
    } else if (title === 'UPP_SHORTCUTS_OFF') {
      showShortcutsHint = false;
      applyEnhancements();
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});