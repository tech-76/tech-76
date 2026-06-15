'use strict';

const projects = [
  {
    name: 'raspberry-pi-linux-labs',
    title: 'Raspberry Pi & Linux Labs',
    category: 'infrastructure',
    type: 'Infrastructure',
    description: 'Raspberry Pi, Orange Pi and Linux administration labs covering Pi-hole DNS filtering, Ubuntu Server, SSH, networking, monitoring, troubleshooting and defensive security.',
    tags: ['Raspberry Pi', 'Ubuntu', 'Pi-hole'],
    url: 'https://github.com/tech-76/raspberry-pi-linux-labs'
  },
  {
    name: 'tech-76',
    title: 'GitHub Profile README',
    category: 'portfolio',
    type: 'Portfolio',
    description: 'GitHub profile overview presenting IT support, service desk, Microsoft 365, Active Directory, networking, PowerShell, Linux and cybersecurity work.',
    tags: ['Profile', 'README', 'Career'],
    url: 'https://github.com/tech-76/tech-76'
  },
  {
    name: 'server-network-virtualization-home-lab',
    title: 'Server, Network & Virtualization Home Lab',
    category: 'infrastructure',
    type: 'Infrastructure',
    description: 'Enterprise-style home lab featuring Dell servers, Cisco equipment, structured cabling, Proxmox virtualization, Linux, NAS storage and RAID configurations.',
    tags: ['Proxmox', 'Cisco', 'NAS / RAID'],
    url: 'https://github.com/tech-76/server-network-virtualization-home-lab'
  },
  {
    name: 'Wireshark-Network-Analysis-Labs',
    title: 'Wireshark Network Analysis Labs',
    category: 'infrastructure',
    type: 'Networking',
    description: 'Packet-capture and protocol-analysis labs covering DNS, DHCP, ICMP, ARP, TCP, HTTP, HTTPS/TLS, IPv6 and troubleshooting workflows.',
    tags: ['Wireshark', 'TCP/IP', 'Protocol Analysis'],
    url: 'https://github.com/tech-76/Wireshark-Network-Analysis-Labs'
  },
  {
    name: 'it-support-project-index',
    title: 'IT Support Project Index',
    category: 'portfolio',
    type: 'Portfolio',
    description: 'Organized index connecting the main IT support, Microsoft 365, Active Directory, networking, PowerShell, Windows and documentation projects.',
    tags: ['Project Index', 'Navigation', 'Documentation'],
    url: 'https://github.com/tech-76/it-support-project-index'
  },
  {
    name: 'IT-Support-Ticket-Documentation',
    title: 'IT Support Ticket Documentation',
    category: 'support',
    type: 'IT Support',
    description: 'Realistic help-desk scenarios covering password resets, Outlook, VPN, Microsoft 365, Active Directory, DNS, user communication and resolution notes.',
    tags: ['Ticketing', 'Help Desk', 'Escalation'],
    url: 'https://github.com/tech-76/IT-Support-Ticket-Documentation'
  },
  {
    name: 'powershell-helpdesk-toolkit',
    title: 'PowerShell Help Desk Toolkit',
    category: 'automation',
    type: 'Automation',
    description: 'Beginner-friendly PowerShell tools for system information, network checks, disk-space checks, service status, printer support and troubleshooting.',
    tags: ['PowerShell', 'Diagnostics', 'Windows'],
    url: 'https://github.com/tech-76/powershell-helpdesk-toolkit'
  },
  {
    name: 'helpdesk-ticket-documentation-samples',
    title: 'Help Desk Ticket Documentation Samples',
    category: 'support',
    type: 'IT Support',
    description: 'Concise ticket examples showing issue summaries, troubleshooting steps, customer communication, resolutions and escalation notes.',
    tags: ['Tickets', 'Customer Support', 'Documentation'],
    url: 'https://github.com/tech-76/helpdesk-ticket-documentation-samples'
  },
  {
    name: 'microsoft-365-admin-lab',
    title: 'Microsoft 365 Admin Lab',
    category: 'support',
    type: 'Microsoft 365',
    description: 'Practical user-account, Outlook, mailbox, MFA, Teams and licensing support workflows with structured documentation.',
    tags: ['Microsoft 365', 'Outlook', 'MFA'],
    url: 'https://github.com/tech-76/microsoft-365-admin-lab'
  },
  {
    name: 'active-directory-windows-server-lab',
    title: 'Active Directory & Windows Server Lab',
    category: 'infrastructure',
    type: 'Infrastructure',
    description: 'Windows Server and Active Directory notes covering users, groups, permissions, password resets, DNS, DHCP, domain controllers and Group Policy.',
    tags: ['Active Directory', 'Windows Server', 'Group Policy'],
    url: 'https://github.com/tech-76/active-directory-windows-server-lab'
  },
  {
    name: 'networking-troubleshooting-labs',
    title: 'Networking Troubleshooting Labs',
    category: 'infrastructure',
    type: 'Networking',
    description: 'Hands-on TCP/IP, DNS, DHCP, subnetting, VPN and diagnostic-command practice for IT support and junior networking roles.',
    tags: ['DNS', 'DHCP', 'VPN'],
    url: 'https://github.com/tech-76/networking-troubleshooting-labs'
  },
  {
    name: 'IT-Support-Portfolio',
    title: 'IT Support Portfolio Repository',
    category: 'portfolio',
    type: 'Portfolio',
    description: 'Central portfolio repository showcasing help-desk documentation, Windows support, Microsoft 365, Active Directory, networking, Linux and PowerShell work.',
    tags: ['Portfolio', 'IT Support', 'Documentation'],
    url: 'https://github.com/tech-76/IT-Support-Portfolio'
  },
  {
    name: 'active-directory-user-management-lab',
    title: 'Active Directory User Management Lab',
    category: 'support',
    type: 'IT Support',
    description: 'User and group administration practice covering password resets, account lockouts, OU structure, permissions, onboarding and offboarding.',
    tags: ['Active Directory', 'User Management', 'Onboarding'],
    url: 'https://github.com/tech-76/active-directory-user-management-lab'
  },
  {
    name: 'instant-dev-environment-lab',
    title: 'Instant Development Environment Lab',
    category: 'automation',
    type: 'Development Tools',
    description: 'Reproducible environment lab using GitHub Codespaces, VS Code Dev Containers, Docker, Linux tools and GitHub Actions.',
    tags: ['Codespaces', 'Docker', 'GitHub Actions'],
    url: 'https://github.com/tech-76/instant-dev-environment-lab'
  },
  {
    name: 'incident-response-documentation',
    title: 'Incident Response Documentation',
    category: 'security',
    type: 'Cybersecurity',
    description: 'Structured documentation for identifying, investigating, escalating, containing and reviewing security incidents.',
    tags: ['Incident Response', 'Blue Team', 'Escalation'],
    url: 'https://github.com/tech-76/incident-response-documentation'
  },
  {
    name: 'security-awareness-documentation',
    title: 'Security Awareness Documentation',
    category: 'security',
    type: 'Cybersecurity',
    description: 'User-focused guidance covering phishing, password security, MFA, social engineering, malware awareness, data protection and safe browsing.',
    tags: ['Security Awareness', 'Phishing', 'MFA'],
    url: 'https://github.com/tech-76/security-awareness-documentation'
  },
  {
    name: 'linux-security-notes',
    title: 'Linux Security Notes',
    category: 'security',
    type: 'Cybersecurity',
    description: 'Linux hardening notes covering SSH security, firewalls, user permissions, log review, security auditing and command-line administration.',
    tags: ['Linux', 'SSH', 'Hardening'],
    url: 'https://github.com/tech-76/linux-security-notes'
  },
  {
    name: 'cybersecurity-foundations-labs',
    title: 'Cybersecurity Foundations Labs',
    category: 'security',
    type: 'Cybersecurity',
    description: 'Defensive security foundations covering awareness, access control, vulnerability-assessment concepts, Wireshark, Nmap and incident response.',
    tags: ['Security Fundamentals', 'Nmap', 'Access Control'],
    url: 'https://github.com/tech-76/cybersecurity-foundations-labs'
  },
  {
    name: 'cpanel-website-email-support-notes',
    title: 'cPanel Website & Email Support Notes',
    category: 'support',
    type: 'Web & Email Support',
    description: 'Support notes for cPanel, hosting, website uploads, DNS, SSL, contact forms, SMTP, IMAP and email-delivery troubleshooting.',
    tags: ['cPanel', 'DNS / SSL', 'Email'],
    url: 'https://github.com/tech-76/cpanel-website-email-support-notes'
  },
  {
    name: 'linux-support-command-notes',
    title: 'Linux Support Command Notes',
    category: 'support',
    type: 'Linux Support',
    description: 'Command-line support notes covering files, permissions, users, networking, processes, logs, services, SSH and package management.',
    tags: ['Linux', 'Bash', 'Troubleshooting'],
    url: 'https://github.com/tech-76/linux-support-command-notes'
  },
  {
    name: 'powershell-it-automation-scripts',
    title: 'PowerShell IT Automation Scripts',
    category: 'automation',
    type: 'Automation',
    description: 'PowerShell scripts for common IT support tasks including system information, connectivity testing, service checks and disk checks.',
    tags: ['PowerShell', 'Automation', 'Diagnostics'],
    url: 'https://github.com/tech-76/powershell-it-automation-scripts'
  },
  {
    name: 'microsoft-365-email-support-lab',
    title: 'Microsoft 365 & Email Support Lab',
    category: 'support',
    type: 'Microsoft 365',
    description: 'Outlook, SMTP, IMAP, DNS, MX, SPF, DKIM, DMARC, MFA and mail-flow troubleshooting documentation.',
    tags: ['Microsoft 365', 'Email Security', 'DNS'],
    url: 'https://github.com/tech-76/microsoft-365-email-support-lab'
  },
  {
    name: 'windows-desktop-support-lab',
    title: 'Windows Desktop Support Lab',
    category: 'support',
    type: 'Desktop Support',
    description: 'Windows 10/11 troubleshooting guides for common endpoint, printer, driver, software, access and user-support issues.',
    tags: ['Windows', 'Desktop Support', 'Printers'],
    url: 'https://github.com/tech-76/windows-desktop-support-lab'
  }
];

function initializeNavigation() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-navigation]');

  if (!toggle || !navigation) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(willOpen));
    navigation.classList.toggle('is-open', willOpen);
    document.body.classList.toggle('menu-open', willOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeMenu();
  });
}

function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'directory-card';
  article.dataset.category = project.category;

  const top = document.createElement('div');
  top.className = 'directory-card-top';

  const pill = document.createElement('span');
  pill.className = 'pill';
  pill.textContent = project.type;

  const repoLabel = document.createElement('span');
  repoLabel.className = 'repo-label';
  repoLabel.textContent = 'Public repo';

  top.append(pill, repoLabel);

  const title = document.createElement('h2');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.textContent = project.description;

  const tags = document.createElement('div');
  tags.className = 'tag-row';
  project.tags.forEach((tag) => {
    const tagElement = document.createElement('span');
    tagElement.textContent = tag;
    tags.append(tagElement);
  });

  const link = document.createElement('a');
  link.className = 'card-link';
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `View ${project.title} repository on GitHub`);
  link.innerHTML = 'View repository <span aria-hidden="true">↗</span>';

  article.append(top, title, description, tags, link);
  return article;
}

function initializeProjectDirectory() {
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;

  const buttons = [...document.querySelectorAll('[data-project-filter]')];
  const searchInput = document.querySelector('[data-project-search]');
  const summary = document.querySelector('[data-results-summary]');
  let activeCategory = 'all';
  let searchTerm = '';

  const render = () => {
    const filtered = projects.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      const searchableText = [project.name, project.title, project.type, project.description, ...project.tags]
        .join(' ')
        .toLowerCase();
      return matchesCategory && searchableText.includes(searchTerm);
    });

    grid.replaceChildren();

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = '<h2>No matching projects</h2><p>Try another category or a broader search term.</p>';
      grid.append(empty);
    } else {
      const fragment = document.createDocumentFragment();
      filtered.forEach((project) => fragment.append(createProjectCard(project)));
      grid.append(fragment);
    }

    if (summary) {
      const noun = filtered.length === 1 ? 'project' : 'projects';
      summary.textContent = `Showing ${filtered.length} ${noun}${activeCategory === 'all' ? '' : ` in ${buttons.find((button) => button.dataset.projectFilter === activeCategory)?.textContent.trim() || activeCategory}`}.`;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.projectFilter || 'all';
      buttons.forEach((item) => item.classList.toggle('is-active', item === button));
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      render();
    });
  }

  render();
}

function initializeDynamicYear() {
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = currentYear;
  });
}

initializeNavigation();
initializeProjectDirectory();
initializeDynamicYear();
