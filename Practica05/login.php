<?php
session_start();
require_once 'conexion.php';

// Generar token CSRF para proteger el formulario
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

// Control básico de intentos fallidos
if (!isset($_SESSION['intentos_login'])) {
    $_SESSION['intentos_login'] = 0;
    $_SESSION['bloqueo_hasta'] = 0;
}

$errores = [];
$mensaje_exito = '';
$correo_ingresado = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // 1. Verificar bloqueo temporal por exceso de intentos
    if (time() < $_SESSION['bloqueo_hasta']) {
        $segundos_restantes = $_SESSION['bloqueo_hasta'] - time();
        $errores['general'] = "Demasiados intentos fallidos. Por seguridad, espera {$segundos_restantes} segundos antes de volver a intentarlo.";
    } else {
        // 2. Validar token CSRF
        $token_recibido = $_POST['csrf_token'] ?? '';
        if (!hash_equals($_SESSION['csrf_token'], $token_recibido)) {
            $errores['general'] = "Error de validación de seguridad (Token inválido). Recarga la página e intenta de nuevo.";
        } else {
            // 3. Saneamiento y validación de campos
            $correo_raw = trim($_POST['correo'] ?? '');
            $correo_ingresado = htmlspecialchars($correo_raw, ENT_QUOTES, 'UTF-8');
            $password = $_POST['password'] ?? '';

            // Validación de Correo Electrónico
            if (empty($correo_raw)) {
                $errores['correo'] = "El correo electrónico es obligatorio.";
            } elseif (!filter_var($correo_raw, FILTER_VALIDATE_EMAIL)) {
                $errores['correo'] = "Ingresa un formato de correo electrónico válido (ej. usuario@dominio.com).";
            } elseif (strlen($correo_raw) > 100) {
                $errores['correo'] = "El correo electrónico no debe exceder los 100 caracteres.";
            }

            // Validación de Contraseña (ajustada a mínimo 5 caracteres para permitir tus registros de BD)
            if (empty($password)) {
                $errores['password'] = "La contraseña es obligatorio ingresarla.";
            } elseif (strlen($password) < 5) {
                $errores['password'] = "La contraseña debe tener al menos 5 caracteres.";
            }

            // 4. Verificación de credenciales contra la tabla `usuarios` de `db_mecagest`
            if (empty($errores)) {
                $correo_normalizado = strtolower($correo_raw);

                $stmt = $pdo->prepare("SELECT id, nombre, email, password, status FROM usuarios WHERE email = :email LIMIT 1");
                $stmt->execute([':email' => $correo_normalizado]);
                $usuario_bd = $stmt->fetch();

                // Comparamos el hash MD5 de la contraseña ingresada contra la columna `password`
                if ($usuario_bd && hash_equals($usuario_bd['password'], md5($password))) {
                    
                    // Verificar que el usuario esté activo (status = 1)
                    if ((int)$usuario_bd['status'] !== 1) {
                        $errores['general'] = "Tu cuenta se encuentra inactiva. Contacta al administrador.";
                    } else {
                        // Login exitoso: regenerar ID de sesión para evitar Session Fixation
                        session_regenerate_id(true);
                        $_SESSION['intentos_login'] = 0;
                        $_SESSION['bloqueo_hasta'] = 0;

                        $_SESSION['usuario_id'] = $usuario_bd['id'];
                        $_SESSION['usuario_nombre'] = $usuario_bd['nombre'];
                        $_SESSION['usuario_email'] = $usuario_bd['email'];

                        $mensaje_exito = "¡Bienvenido(a), " . htmlspecialchars($_SESSION['usuario_nombre'], ENT_QUOTES, 'UTF-8') . "! Has iniciado sesión correctamente. Redirigiendo...";

                        // Espera 2 segundos para que se lea el mensaje y redirige
                        header("Refresh: 2; url=../Practica04/registroUsuarios.html");
                    }
                } else {
                    // Incrementar contador de fallos con mensaje genérico
                    $_SESSION['intentos_login']++;
                    if ($_SESSION['intentos_login'] >= 3) {
                        $_SESSION['bloqueo_hasta'] = time() + 30;
                        $errores['general'] = "Has superado el límite de 3 intentos. Acceso bloqueado durante 30 segundos.";
                    } else {
                        $intentos_restantes = 3 - $_SESSION['intentos_login'];
                        $errores['general'] = "Credenciales incorrectas. Te quedan {$intentos_restantes} intento(s).";
                    }
                }
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MecaGest - Inicio de Sesión</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --navy-dark: #0b2545;
            --navy-primary: #133c6d;
            --navy-card: #1a477a;
            --orange-accent: #ea580c;
            --orange-hover: #c2410c;
            --bg-light: #f4f7fa;
            --text-dark: #1e293b;
            --text-muted: #64748b;
            --border-line: #cbd5e1;
            --error-red: #dc2626;
            --error-bg: #fef2f2;
            --success-green: #15803d;
            --success-bg: #f0fdf4;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
        }

        body {
            background-color: var(--bg-light);
            color: var(--text-dark);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .hero-header {
            background: linear-gradient(135deg, #091e3a 0%, #133b6b 100%);
            color: #ffffff;
            padding: 2.5rem 1.5rem 4rem;
        }

        .header-container {
            max-width: 960px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1.5rem;
            flex-wrap: wrap;
        }

        .brand-info h1 {
            font-size: 2.4rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin-bottom: 0.25rem;
        }

        .brand-info .subtitle {
            font-size: 1.15rem;
            font-weight: 600;
            color: #e2e8f0;
            margin-bottom: 0.5rem;
        }

        .brand-info .description {
            font-size: 0.88rem;
            color: #94a3b8;
            margin-bottom: 1.25rem;
        }

        .tech-badges {
            display: flex;
            gap: 0.6rem;
            flex-wrap: wrap;
        }

        .badge {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #e2e8f0;
            padding: 0.35rem 0.85rem;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 500;
        }

        .sgtm-card {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 16px;
            padding: 1.25rem 1.75rem;
            text-align: center;
            min-width: 140px;
            backdrop-filter: blur(6px);
        }

        .sgtm-icon-wrapper {
            position: relative;
            display: inline-block;
            margin-bottom: 0.5rem;
        }

        .gear-dot {
            position: absolute;
            top: -4px;
            right: -6px;
            background: var(--orange-accent);
            width: 16px;
            height: 16px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .sgtm-card strong {
            display: block;
            font-size: 0.9rem;
            letter-spacing: 0.05em;
        }

        .sgtm-card span {
            font-size: 0.62rem;
            color: #94a3b8;
            letter-spacing: 0.1em;
            text-transform: uppercase;
        }

        .nav-bar {
            max-width: 960px;
            margin: -1.35rem auto 2rem;
            padding: 0 1.5rem;
            display: flex;
            gap: 0.75rem;
            flex-wrap: wrap;
        }

        .main-wrapper {
            max-width: 960px;
            width: 100%;
            margin: 0 auto 3rem;
            padding: 0 1rem;
        }

        .form-card {
            background: #ffffff;
            border-radius: 16px;
            padding: 2.25rem;
            box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06), 0 4px 10px -2px rgba(15, 23, 42, 0.03);
            border: 1px solid #e2e8f0;
            max-width: 560px;
            margin: 0 auto;
        }

        .card-tab {
            display: inline-block;
            background-color: #f1f5f9;
            color: var(--navy-primary);
            font-size: 0.82rem;
            font-weight: 700;
            padding: 0.45rem 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
        }

        .inner-box {
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 1.75rem;
        }

        .alert {
            padding: 0.9rem 1rem;
            border-radius: 10px;
            font-size: 0.86rem;
            margin-bottom: 1.5rem;
            line-height: 1.45;
            font-weight: 500;
        }

        .alert-error {
            background-color: var(--error-bg);
            color: var(--error-red);
            border: 1px solid #fecaca;
        }

        .alert-success {
            background-color: var(--success-bg);
            color: var(--success-green);
            border: 1px solid #bbf7d0;
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            font-size: 0.82rem;
            font-weight: 600;
            color: #334155;
            margin-bottom: 0.5rem;
        }

        .form-group label span.req {
            color: var(--orange-accent);
        }

        .input-line {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            border-bottom: 1.5px solid var(--border-line);
            padding-bottom: 0.55rem;
            transition: border-color 0.2s ease;
        }

        .input-line:focus-within {
            border-bottom-color: var(--orange-accent);
        }

        .input-line.has-error {
            border-bottom-color: var(--error-red);
        }

        .input-line svg {
            color: #94a3b8;
            flex-shrink: 0;
        }

        .input-line input {
            width: 100%;
            border: none;
            outline: none;
            font-size: 0.95rem;
            color: var(--text-dark);
            background: transparent;
        }

        .input-line input::placeholder {
            color: #94a3b8;
        }

        .toggle-pass {
            background: none;
            border: none;
            cursor: pointer;
            color: #64748b;
            font-size: 0.78rem;
            font-weight: 600;
        }

        .field-error {
            color: var(--error-red);
            font-size: 0.78rem;
            margin-top: 0.4rem;
            display: flex;
            align-items: center;
            gap: 0.3rem;
        }

        .form-options {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.82rem;
            margin-bottom: 1.75rem;
            color: var(--text-muted);
        }

        .form-options label {
            display: flex;
            align-items: center;
            gap: 0.4rem;
            cursor: pointer;
        }

        .form-options a {
            color: var(--navy-primary);
            font-weight: 600;
            text-decoration: none;
        }

        .form-options a:hover {
            text-decoration: underline;
        }

        .form-actions {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            margin-top: 1.5rem;
        }

        .btn-clear {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            color: #475569;
            padding: 0.7rem 1.35rem;
            border-radius: 999px;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }

        .btn-clear:hover {
            background: #f1f5f9;
        }

        .btn-submit {
            background: var(--orange-accent);
            border: none;
            color: #ffffff;
            padding: 0.75rem 1.75rem;
            border-radius: 999px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 12px rgba(234, 88, 12, 0.28);
            transition: background 0.2s, transform 0.1s;
        }

        .btn-submit:hover {
            background: var(--orange-hover);
        }

        .btn-submit:active {
            transform: translateY(1px);
        }

        .demo-hint {
            margin-top: 1.5rem;
            padding: 0.85rem 1rem;
            background: #f8fafc;
            border: 1px dashed #cbd5e1;
            border-radius: 10px;
            font-size: 0.78rem;
            color: #475569;
            line-height: 1.6;
        }
    </style>
</head>
<body>

    <header class="hero-header">
        <div class="header-container">
            <div class="brand-info">
                <h1>MecaGest</h1>
                <div class="subtitle">Acceso al sistema de gestión</div>
                <p class="description">Autenticación conectada a MySQL (db_mecagest) con validación en PHP.</p>
                <div class="tech-badges">
                    <span class="badge">HTML5 semántico</span>
                    <span class="badge">CSS puro</span>
                    <span class="badge">PHP 8 + PDO MySQL</span>
                </div>
            </div>

            <div class="sgtm-card">
                <div class="sgtm-icon-wrapper">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                        <circle cx="7" cy="17" r="2"/>
                        <path d="M9 17h6"/>
                        <circle cx="17" cy="17" r="2"/>
                    </svg>
                    <span class="gear-dot">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3">
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </span>
                </div>
                <strong>SGTM</strong>
                <span>SOFT4C DEV</span>
            </div>
        </div>
    </header>

    <nav class="nav-bar"></nav>

    <main class="main-wrapper">
        <div class="form-card">
            <div class="card-tab">Iniciar sesión</div>
            <div class="inner-box">
                <?php if (!empty($errores['general'])): ?>
                    <div class="alert alert-error">
                        <?= htmlspecialchars($errores['general'], ENT_QUOTES, 'UTF-8') ?>
                    </div>
                <?php endif; ?>

                <?php if (!empty($mensaje_exito)): ?>
                    <div class="alert alert-success">
                        <?= $mensaje_exito ?>
                    </div>
                <?php endif; ?>

                <form method="POST" action="<?= htmlspecialchars($_SERVER['PHP_SELF'], ENT_QUOTES, 'UTF-8') ?>" novalidate>
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">

                    <div class="form-group">
                        <label for="correo">Correo Electrónico <span class="req">*</span></label>
                        <div class="input-line <?= isset($errores['correo']) ? 'has-error' : '' ?>">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                <polyline points="22,6 12,13 2,6"/>
                            </svg>
                            <input
                                type="email"
                                id="correo"
                                name="correo"
                                placeholder="251113@utxicotepec.edu.mx"
                                value="<?= $correo_ingresado ?>"
                                maxlength="100"
                                required
                            >
                        </div>
                        <?php if (isset($errores['correo'])): ?>
                            <div class="field-error"><?= htmlspecialchars($errores['correo'], ENT_QUOTES, 'UTF-8') ?></div>
                        <?php endif; ?>
                    </div>

                    <div class="form-group">
                        <label for="password">Contraseña <span class="req">*</span></label>
                        <div class="input-line <?= isset($errores['password']) ? 'has-error' : '' ?>">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                            </svg>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="••••••••••••"
                                minlength="5"
                                required
                            >
                            <button type="button" class="toggle-pass" onclick="togglePassword()">Mostrar</button>
                        </div>
                        <?php if (isset($errores['password'])): ?>
                            <div class="field-error"><?= htmlspecialchars($errores['password'], ENT_QUOTES, 'UTF-8') ?></div>
                        <?php endif; ?>
                    </div>

                    <div class="form-options">
                        <label>
                            <input type="checkbox" name="recordar"> Mantener sesión iniciada
                        </label>
                        <a href="../Practica04/registroUsuarios.html">¿No tienes cuenta? Regístrate</a>
                    </div>

                    <div class="form-actions">
                        <button type="reset" class="btn-clear">Limpiar</button>
                        <button type="submit" class="btn-submit">
                            Ingresar
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                            </svg>
                        </button>
                    </div>
                </form>
                        <!--
                <div class="demo-hint">
                    <strong>Usuarios registrados en <code>db_mecagest</code>:</strong><br>
                    • <code>251113@utxicotepec.edu.mx</code> / <code>qwerty123</code><br>
                    • <code>j.perez@gmail.com</code> / <code>12345</code><br>
                    • <code>patty.reyes@outlook.com</code> / <code>67890</code>
                </div>
                -->
            </div>
        </div>
    </main>

    <script>
        function togglePassword() {
            const input = document.getElementById('password');
            const btn = document.querySelector('.toggle-pass');
            if (input.type === 'password') {
                input.type = 'text';
                btn.textContent = 'Ocultar';
            } else {
                input.type = 'password';
                btn.textContent = 'Mostrar';
            }
        }
    </script>
</body>
</html>