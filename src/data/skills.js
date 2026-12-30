// Only skills that the resume, a project's documentation or a public repository confirms.
// proof: project ids, or 'work' (BOMARE), 'freelance', 'research', 'study', or a key of `repos`.
const gh = (r) => `https://github.com/ZYNOCODES/${r}`;
export const repos = {
  rbac: ['RBAC authentication server', gh('Auth_RBAC-serverSide')],
  pki: ['PKI implementation', gh('PKI-IMPLIMENTATION')],
  radius: ['RADIUS implementation', gh('RADUIS-IMPLIMENTATION')],
  torch: ['PyTorch deep learning practice', gh('MyPriticale-DeepLearning-Using-PyTorch')],
  notebook: ['Vulnerability classification notebook', gh('Smart-Contracts-Vulnerability-Classification-Using-Deep-Learning')],
  cpp: ['C++ projects', gh('CPP_Projects')],
  sockets: ['Multi-client TCP server in C', gh('socket-tcp-implimentation-with-multiClients-using-C')],
};

export const domains = [
  { id: 'backend', name: 'Backend engineering', short: 'Backend', line: 'Node.js services that answer fast and move slow work out of the request.' },
  { id: 'languages', name: 'Languages', short: 'Languages', line: 'JavaScript every day. The others where they fit.' },
  { id: 'data', name: 'Databases and architecture', short: 'Databases', line: 'Records that stay correct when many people write at once.' },
  { id: 'security', name: 'Cybersecurity', short: 'Cybersecurity', line: 'A Master’s degree in Information Systems Security, applied to real APIs.' },
  { id: 'ai', name: 'AI and machine learning', short: 'AI', line: 'Research on models that find vulnerabilities in code.' },
  { id: 'industrial', name: 'Industrial software', short: 'Industrial', line: 'Manufacturing Execution Systems, from the scanner to the dashboard.' },
  { id: 'infra', name: 'Linux and infrastructure', short: 'Infrastructure', line: 'From an empty server to a monitored application.' },
  { id: 'frontend', name: 'Frontend engineering', short: 'Frontend', line: 'Interfaces that match the systems behind them.' },
];

const list = [
  // Backend engineering
  ['nodejs', 'Node.js', 'backend', 'My main runtime. I use it for REST APIs, background workers, TCP gateways and the shop-floor services of a factory.', 'express nestjs postgresql redis socketio javascript', 'mes ivr gps qrpay lcm work', 'node backend developer engineer'],
  ['express', 'Express.js', 'backend', 'The framework behind most of my APIs, organised in layers: routes, validation, services and data access.', 'nodejs rest validation sequelize jwt', 'mes gps qrpay fidelyra hr', 'expressjs'],
  ['nestjs', 'NestJS', 'backend', 'Used for the APIs of a multi-tenant calling platform, where modules keep telephony, campaigns and billing apart.', 'nodejs typescript bullmq redis', 'ivr', 'nest'],
  ['rest', 'REST API development', 'backend', 'Resources, clear errors, pagination and permissions, documented so that web, mobile and station clients can rely on them.', 'express apiarch validation jwt', 'mes hr lcm work freelance', 'restful api'],
  ['apiarch', 'API architecture', 'backend', 'Splitting a product into services with one responsibility each, so a gateway can restart while the API keeps answering.', 'rest systemdesign realtime nodejs', 'gps mes ivr', 'backend architecture scalable microservices'],
  ['sequelize', 'Sequelize ORM', 'backend', 'Models, relations, migrations and transactions on SQL databases, with raw locks where the ORM is not enough.', 'postgresql mysql transactions express', 'mes concrast kidsybook toodir work'],
  ['redis', 'Redis', 'backend', 'Queues, counters shared between nodes, short-lived tokens and the adapter that spreads live events.', 'bullmq socketio nodejs ratelimit', 'ivr qrpay fidelyra toodir'],
  ['bullmq', 'BullMQ', 'backend', 'Call campaigns become jobs. Workers respect a limit per worker, per second and per telephony node.', 'redis jobs nodejs nestjs', 'ivr', 'queue'],
  ['jobs', 'Background job processing', 'backend', 'Calls, document generation and AI pictures run outside the request, with progress sent back live.', 'bullmq redis realtime', 'ivr kidsybook qrpay', 'worker queue asynchronous'],
  ['socketio', 'Socket.IO', 'backend', 'Authenticated live channels for dashboards, wall displays and call results.', 'websockets realtime redis nodejs', 'mes ivr gps lcm concrast'],
  ['websockets', 'WebSockets', 'backend', 'Persistent connections when polling is too slow, including payment confirmations.', 'socketio realtime tcp', 'qrpay gps', 'web socket'],
  ['realtime', 'Real-time applications', 'backend', 'Production events, vehicle positions and call states appear on screen as they happen.', 'socketio monitoring websockets jobs', 'mes gps ivr lcm', 'real time'],
  ['validation', 'Request validation', 'backend', 'Input is checked before it reaches the business logic, and environment settings are checked at startup.', 'express secureapi rest', 'hr toodir work', 'joi zod input'],
  ['ratelimit', 'Rate limiting', 'backend', 'Separate limits for sign-in, one-time codes and ordinary traffic.', 'redis secureapi express', 'toodir ivr work', 'throttling'],
  ['tcp', 'TCP gateways', 'backend', 'Framing and decoding binary messages from vehicle trackers, isolated from the sockets so they can be tested alone.', 'nodejs realtime websockets', 'gps sockets', 'protocol socket parser'],
  // Languages
  ['javascript', 'JavaScript', 'languages', 'The language I write most, on the server and in the browser.', 'nodejs react typescript', 'mes gps work', 'js es6 modern'],
  ['typescript', 'TypeScript', 'languages', 'Typed code for larger services and 3D scenes.', 'nestjs javascript react', 'ivr vellmare', 'ts'],
  ['python', 'Python', 'languages', 'Station clients on the factory floor, machine learning research and Blender automation.', 'stations pytorch flower', 'mes lcm vellmare research'],
  ['rust', 'Rust', 'languages', 'A personal interest: I wrote a multithreaded file downloader to practise concurrency and systems programming.', 'cpp linux', '', 'systems programming downloader'],
  ['cpp', 'C++', 'languages', 'Learned during my computer science degree and used for academic projects.', 'rust', 'cpp study', 'cplusplus c'],
  // Databases and architecture
  ['postgresql', 'PostgreSQL', 'data', 'My usual database. I use its constraints, indexes and locks to protect the rules of the business.', 'sql transactions locking modeling sequelize', 'mes qrpay gps ivr lcm', 'postgres'],
  ['sql', 'SQL', 'data', 'Queries, ordered migrations and indexes written for the questions the product really asks.', 'postgresql mysql modeling', 'lcm mes sav'],
  ['mysql', 'MySQL', 'data', 'Runs the after-sales and attendance platforms, including migrations from free text to relations.', 'sql sequelize', 'sav hr'],
  ['sqlite', 'SQLite', 'data', 'A local database for software that must work without an internet connection.', 'sql electron', 'perimo', 'offline'],
  ['mongodb', 'MongoDB', 'data', 'I know document databases from coursework and certified training. My production systems use SQL.', 'modeling', 'study', 'nosql mongo'],
  ['modeling', 'Database modeling', 'data', 'Entities, relations and history tables that still answer questions a year later.', 'postgresql sql integrity', 'mes lcm perimo sav', 'schema design'],
  ['transactions', 'Database transactions', 'data', 'A scan, a pallet change or a payment is saved completely or not at all.', 'postgresql locking integrity', 'mes qrpay lcm perimo'],
  ['locking', 'Row-level locking', 'data', 'Two stations can scan at the same moment. The second waits, then sees the right count.', 'transactions concurrency postgresql', 'mes fidelyra work', 'row lock'],
  ['concurrency', 'Concurrency control', 'data', 'Advisory locks for serial numbers, unique indexes for open pallets and idempotency keys for payments.', 'locking idempotency transactions', 'mes qrpay fidelyra'],
  ['idempotency', 'Idempotency', 'data', 'The same payment can arrive twice. It is recorded once and both calls get the same receipt.', 'concurrency integrity rest', 'qrpay fidelyra'],
  ['integrity', 'Data integrity', 'data', 'Constraints, append-only ledgers and documents that are cancelled instead of edited.', 'transactions modeling audit', 'qrpay fidelyra perimo concrast'],
  ['systemdesign', 'System design', 'data', 'Choosing what runs where, what may fail alone, and how the parts talk to each other.', 'apiarch integrity jobs tcp', 'mes ivr gps', 'distributed application architecture'],
  // Cybersecurity
  ['appsec', 'Application security', 'security', 'Protection against SQL injection, cross-site scripting and data exposure, built into the API.', 'secureapi validation jwt', 'work concrast toodir', 'software security xss injection cybersecurity engineer'],
  ['secureapi', 'Secure API design', 'security', 'Every route knows who is calling, what they may do and how often.', 'jwt rbac ratelimit validation', 'mes ivr qrpay', 'secure backend development'],
  ['jwt', 'JWT authentication', 'security', 'Signed access tokens, and refresh token families that detect reuse.', 'rbac secureapi express', 'mes fidelyra work', 'json web token'],
  ['rbac', 'Role-based access control', 'security', 'Operators, managers, tenants and administrators each see and change only what their role allows.', 'jwt secureapi machineid', 'mes sav rbac work', 'authorization permissions roles'],
  ['machineid', 'Machine identities', 'security', 'Stations and services get their own secrets, separate from people and limited to one job.', 'rbac secureapi stations', 'lcm mes ivr', 'service authentication'],
  ['audit', 'Audit trails', 'security', 'Append-only history that shows who changed what, and when.', 'integrity rbac', 'qrpay mes', 'logging'],
  ['contracts', 'Smart contract security', 'security', 'The subject of my graduation research: detecting vulnerable contracts before they are deployed.', 'vulndetect codeberta federated', 'research notebook', 'blockchain solidity'],
  ['vulndetect', 'Vulnerability detection', 'security', 'Models trained to recognise classes of vulnerabilities in source code.', 'contracts codeberta deeplearning', 'research notebook', 'ai-based detection'],
  ['pki', 'PKI and network access', 'security', 'Certificates and RADIUS, implemented during my Master’s degree. Certificate pinning is used between Perimo stations.', 'tls machineid', 'pki radius perimo', 'certificates authentication public key'],
  // AI and machine learning
  ['federated', 'Federated learning', 'ai', 'Eight simulated clients train one model without sharing their code. I compared FedAvg, FedProx and FedDyn.', 'flower pytorch contracts codeberta', 'research', 'privacy distributed training'],
  ['flower', 'Flower framework', 'ai', 'The framework that ran the federated training rounds of my research.', 'federated pytorch python', 'research', 'flwr'],
  ['pytorch', 'PyTorch', 'ai', 'Used to train and compare the neural networks of my research.', 'deeplearning codeberta python', 'research torch'],
  ['tensorflow', 'TensorFlow', 'ai', 'Learned in a deep learning bootcamp from December 2024 to March 2025.', 'deeplearning python', 'study'],
  ['codeberta', 'CodeBERTa', 'ai', 'The best centralized model in my study, with 90.00% accuracy and 91.00% macro F1.', 'pytorch vulndetect contracts', 'research', 'transformers codebert plbart llm'],
  ['ml', 'Machine learning', 'ai', 'Classical models as an honest baseline before anything deeper.', 'deeplearning python', 'research', 'artificial intelligence research'],
  ['deeplearning', 'Deep learning', 'ai', 'CNN, LSTM and Transformer models compared on the same task.', 'pytorch tensorflow ml', 'research torch', 'neural networks'],
  ['vision', 'Computer vision', 'ai', 'Python work on face detection and recognition models small enough for embedded devices. The code is private.', 'onnx python', '', 'opencv image face'],
  ['onnx', 'ONNX inference', 'ai', 'Running trained vision models outside the framework that trained them. The code is private.', 'vision pytorch python', '', 'model inference onnxruntime'],
  // Industrial software
  ['mes', 'Manufacturing Execution Systems', 'industrial', 'I led the architecture and backend of the MES used on three television and monitor production lines.', 'traceability monitoring quality nodejs postgresql', 'mes lcm work', 'mes software developer manufacturing industrial'],
  ['traceability', 'Production traceability', 'industrial', 'Each unit keeps its panel, motherboard and serial numbers, with every scan, defect, repair and pallet.', 'genealogy mes modeling', 'mes lcm', 'industrial'],
  ['genealogy', 'QR-based product genealogy', 'industrial', 'Scan the code on a television and read its components, its tests and its warranty.', 'traceability scanners labels', 'mes lcm work', 'qr code'],
  ['quality', 'Quality control systems', 'industrial', 'Test results, sampling and defect analysis, so teams see which faults cost the most.', 'repair mes monitoring', 'mes lcm', 'industrial'],
  ['repair', 'Repair and retest workflows', 'industrial', 'A failed unit goes to repair, returns to testing and cannot skip a step.', 'quality traceability', 'mes lcm sav'],
  ['monitoring', 'Production monitoring', 'industrial', 'Hourly pace, target gap and downtime on dashboards and wall displays.', 'realtime socketio mes', 'mes lcm', 'real-time production events dashboard'],
  ['scanners', 'Barcode scanner integration', 'industrial', 'Serial scanners that reconnect by themselves and ignore the same code read twice.', 'raspberry stations labels', 'mes lcm perimo work', 'hardware integration'],
  ['labels', 'Label printer integration', 'industrial', 'Labels converted to ZPL for network printers, with checks and retries.', 'scanners stations genealogy', 'mes lcm work', 'zpl hardware zebra'],
  ['raspberry', 'Raspberry Pi', 'industrial', 'Small gateways that carry scans from the line to the server.', 'scanners linux python', 'mes work', 'iot edge hardware'],
  ['stations', 'Python station clients', 'industrial', 'PyQt desktop applications for assembly, release and pallets, packaged for Ubuntu and Windows.', 'python scanners machineid', 'mes lcm work', 'pyqt5 pyqt6 workstation'],
  // Linux and infrastructure
  ['linux', 'Linux administration', 'infra', 'Users, services, logs and updates on servers that stay online.', 'ubuntu ssh systemd', 'freelance', 'server administration devops'],
  ['ubuntu', 'Ubuntu Server', 'infra', 'My usual system, from a clean VPS to a running product.', 'linux nginx docker', 'freelance work'],
  ['docker', 'Docker and Compose', 'infra', 'Backend applications and their databases described in one file and started the same way everywhere.', 'ubuntu postgresql redis', 'ivr freelance', 'docker compose containers'],
  ['nginx', 'Nginx', 'infra', 'A reverse proxy in front of applications, with domains and certificates.', 'tls ubuntu nodejs', 'freelance perimo', 'reverse proxy'],
  ['vps', 'Production deployment', 'infra', 'I prepare, secure and deploy applications alone, on providers including Hostinger and AWS.', 'nginx docker backups ssh', 'freelance', 'vps hosting aws hostinger'],
  ['tls', 'HTTPS and SSL/TLS', 'infra', 'Certificates installed, renewed and enforced.', 'nginx pki', 'freelance', 'ssl certificate'],
  ['ssh', 'SSH hardening', 'infra', 'Restricted access to the server before anything else is installed.', 'firewall linux', 'freelance', 'linux server hardening'],
  ['firewall', 'UFW and Fail2ban', 'infra', 'Only the needed ports are open, and repeated attacks are blocked.', 'ssh linux', 'freelance', 'firewall'],
  ['systemd', 'systemd services', 'infra', 'Applications start at boot and restart after a failure.', 'linux observe', 'freelance'],
  ['observe', 'Server monitoring', 'infra', 'Health checks and logs to find a problem in production before users report it.', 'systemd backups', 'freelance', 'production troubleshooting'],
  ['backups', 'Backup management', 'infra', 'Automated copies of production data.', 'observe postgresql', 'freelance'],
  // Frontend engineering
  ['react', 'React', 'frontend', 'Dashboards, workspaces and wall displays for the systems I build.', 'vite tailwind apiclient javascript', 'mes ivr qrpay lcm fidelyra', 'reactjs react.js full-stack'],
  ['vite', 'Vite', 'frontend', 'Fast development and small builds. This portfolio uses it too.', 'react tailwind', 'mes work'],
  ['tailwind', 'Tailwind CSS', 'frontend', 'Consistent interfaces without a growing pile of styles.', 'react responsive', 'ivr kidsybook perimo', 'tailwindcss'],
  ['responsive', 'Responsive interfaces', 'frontend', 'The same product on a phone, a desk and a television.', 'react tailwind', 'mes concrast fidelyra', 'web application development ui'],
  ['apiclient', 'API integration', 'frontend', 'Connecting React, mobile and Flutter applications to the APIs I design.', 'rest react socketio', 'work qrpay hr', 'flutter rest'],
  ['reactnative', 'React Native', 'frontend', 'Mobile applications with Expo, sharing their API with the web product.', 'react apiclient', 'qrpay toodir kidsybook', 'expo mobile'],
  ['three', 'Three.js', 'frontend', 'Real-time 3D places and storage rooms in the browser.', 'react', 'maqam vellmare perimo', 'webgl 3d'],
  ['electron', 'Electron', 'frontend', 'Desktop software that keeps working offline.', 'sqlite react', 'perimo', 'desktop'],
];
const words = (s) => (s ? s.split(' ') : []);
export const skills = list.map(([id, name, domain, text, near, proof, also = '']) => ({ id, name, domain, text, near: words(near), proof: words(proof), also }));
export const skillById = Object.fromEntries(skills.map((s) => [s.id, s]));
// The names used in a project's stack, as skills.
const inStack = { 'Node.js': 'nodejs', Express: 'express', NestJS: 'nestjs', PostgreSQL: 'postgresql', MySQL: 'mysql', SQLite: 'sqlite', Redis: 'redis', BullMQ: 'bullmq', 'Socket.IO': 'socketio', TCP: 'tcp', React: 'react', 'React Native': 'reactnative', Expo: 'reactnative', 'Three.js': 'three', Electron: 'electron', Python: 'python', PyQt5: 'stations', PyQt6: 'stations', 'Raspberry Pi': 'raspberry' };
export const skillsOf = (id, stack = []) => { const named = new Set(stack.map((t) => inStack[t])); return skills.filter((s) => s.proof.includes(id) || named.has(s.id)); };
