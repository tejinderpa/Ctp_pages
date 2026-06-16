import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logosDir = path.join(__dirname, 'public', 'logos');
fs.mkdirSync(logosDir, { recursive: true });

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/upload') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { name, base64 } = data;
        if (!name || !base64) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing name or base64' }));
          return;
        }

        const slug = slugify(name);
        const buffer = Buffer.from(base64.split(',')[1], 'base64');
        const dest = path.join(logosDir, `${slug}.png`);
        
        fs.writeFileSync(dest, buffer);
        console.log(`Saved logo for: ${name} -> ${slug}.png`);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, slug }));
      } catch (err) {
        console.error('Error handling upload:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  } else if (req.method === 'GET' && req.url === '/companies') {
    const companiesPath = path.join(__dirname, 'Companies.txt');
    const content = fs.readFileSync(companiesPath, 'utf-8');
    const lines = content.split('\n');
    const list = [];
    
    for (let i = 0; i < lines.length; i += 5) {
      const initials = lines[i]?.trim();
      const name = lines[i+1]?.trim();
      const sector = lines[i+3]?.trim();
      if (name) {
        list.push({ initials, name, sector });
      }
    }
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(list));
  } else if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    // Serve HTML dashboard/tool
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html>
<html>
<head>
  <title>Logo Downloader & Generator</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      max-width: 900px;
      margin: 40px auto;
      padding: 20px;
    }
    h1 {
      color: #38bdf8;
      border-bottom: 1px solid #334155;
      padding-bottom: 10px;
    }
    #progress-container {
      background: #1e293b;
      border-radius: 8px;
      padding: 15px;
      margin: 20px 0;
    }
    #progress-bar-fill {
      height: 10px;
      background: #38bdf8;
      width: 0%;
      border-radius: 5px;
      transition: width 0.3s;
    }
    button {
      background: #38bdf8;
      color: #0f172a;
      border: none;
      padding: 10px 20px;
      font-size: 16px;
      font-weight: bold;
      border-radius: 5px;
      cursor: pointer;
      margin-right: 10px;
    }
    button:hover {
      background: #0ea5e9;
    }
    #log {
      background: #020617;
      border: 1px solid #1e293b;
      height: 400px;
      overflow-y: scroll;
      padding: 15px;
      font-family: monospace;
      border-radius: 8px;
    }
    .log-entry {
      margin-bottom: 5px;
    }
    .success { color: #4ade80; }
    .fail { color: #f87171; }
    .info { color: #e2e8f0; }
  </style>
</head>
<body>
  <h1>Logo Downloader &amp; Generator Tool</h1>
  <p>This page runs in your browser to fetch company logos or generate premium gradient logos for local storage.</p>
  
  <div style="margin-bottom: 20px;">
    <button id="start-btn">Start Download &amp; Generation Process</button>
  </div>

  <div id="progress-container">
    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
      <span id="progress-text">Progress: 0/0</span>
      <span id="progress-percent">0%</span>
    </div>
    <div style="background: #334155; height: 10px; border-radius: 5px; overflow: hidden;">
      <div id="progress-bar-fill"></div>
    </div>
  </div>

  <h2>Logs</h2>
  <div id="log">Click Start to begin.</div>

  <canvas id="helper-canvas" width="256" height="256" style="display:none;"></canvas>

  <script>
    const domainMap = {
      "Saarthee AI": "saarthee.com",
      "Blogstorm.ai": "blogstorm.ai",
      "Sprih Innovations": "sprih.com",
      "Multi TV Tech Solution": "multitv.in",
      "Exposys Data Labs": "exposysdata.com",
      "Dyyota Tech Pvt. Ltd.": "dyyota.com",
      "Avaomme Infotech Pvt. Ltd.": "avaomme.com",
      "Averixus Solutions Pvt. Ltd.": "averixus.com",
      "Mindseekers Technologies Pvt. Ltd.": "mindseekers.com",
      "Triapti Technologies Pvt. Ltd.": "triapti.com",
      "Triptivo Technologies Pvt. Ltd. (Taxi Bazar)": "taxibazar.in",
      "JS Mobileon Pvt. Ltd.": "jsmobileon.com",
      "GoodEd Technologies Pvt. Ltd.": "goodedtech.com",
      "Ambient Scientific India Pvt. Ltd.": "ambientscientific.com",
      "Bit to Byte Robotics": "bittobyterobotics.com",
      "Stemrobo Technology": "stemrobo.com",
      "Anatech Consulting Services": "anatech.in",
      "Elevate Standard": "elevatestandard.com",
      "Navitasys India": "navitasys.com",
      "Hero Steels Limited": "herosteels.com",
      "Gherzi Consulting Engineers Pvt. Ltd.": "gherzi.com",
      "Juniper Green Energy": "junipergreenenergy.com",
      "Oriana Power Limited": "orianapower.com",
      "Cosmos Engineering Works": "cosmosengineering.com",
      "Precise Industrial Solutions Pvt. Ltd.": "preciseindustrial.com",
      "Blacklead Infratech Private Limited": "blacklead.in",
      "Satiq Concrete Manufacturer Pvt. Ltd.": "satiqconcrete.com",
      "Environmental Design": "environmentaldesign.com",
      "Design2Occupancy Services LLP": "design2occupancy.com",
      "Gabion Technology India Ltd.": "gabiontechnology.com",
      "Liger Mobility Pvt. Ltd.": "ligermobility.com",
      "UE Systems Imena Pvt. Ltd.": "uesystems.com",
      "KISCO India Private Limited": "kisco.co.in",
      "Future First": "futurefirst.in",
      "Finlight Ventures Pvt. Ltd.": "finlightventures.com",
      "Decision Tree Analytics and Services": "decisiontreeanalytics.com",
      "Strader Consult Pvt. Ltd.": "straderconsult.com",
      "Choice Consultancy Service Pvt. Ltd.": "choiceconsultancy.co.in",
      "NeenOpal Intelligent Solutions Pvt. Ltd.": "neenopal.com",
      "Oswal Woollen Mills Ltd.": "owm.co.in",
      "Jay Jay Mills Pvt. Ltd.": "jayjaymills.com",
      "Sportsking": "sportsking.co.in",
      "Raspa Pharma Private Limited": "raspapharma.com",
      "Punjab Chemicals and Crop Protection Ltd.": "punjabchemicals.com",
      "Looop Enterprises Ltd.": "looop.in",
      "Ayudo": "ayudo.in",
      "Giri Exports": "giriexports.com",
      "Keerthi Impex": "keerthiimpex.com",
      "Neelkanth Rubber Mills": "neelkanthrubber.com",
      "Kantumpapers": "kantumpapers.com",
      "Kuantumpapers": "kuantumpapers.com",
      "Ricela Health Foods Ltd.": "ricela.com",
      "Millennial Scientific Private Ltd.": "millennialscientific.com",
      "Government of Andhra Pradesh Water Resources Department": "apwaterresources.gov.in",
      "LearnFlu Edutech": "learnflu.com",
      "Addictive Learning Technologies LTD": "addictivelearning.com",
      "Gladify Edutech Pvt. Ltd.": "gladify.in",
      "Leadlly Edusolutions Pvt. Ltd.": "leadlly.in",
      "Unlox Academy": "unlox.in",
      "Matiks Mental Arithmetic Private Ltd.": "matiks.in",
      "Menrol Skills Pvt. Ltd.": "menrol.com",
      "Levelup for Women": "levelupforwomen.org",
      "Maxop": "maxop.in",
      "AAPT Outsourcing Solutions Pvt. Ltd.": "aapt.co.in",
      "Aggarsain Fibers Pvt. Ltd.": "aggarsainfibers.com",
      "BlockExcel Pvt. Ltd.": "blockexcel.com",
      "Excellence Technology": "excellencetechnology.in",
      "Guangdong Academy of Agricultural Sciences": "gdaas.cn",
      "Jyesta Corporate Entity": "jyesta.com",
      "Pinnacle": "pinnacle.co.in",
      "Pinnaclo Educare": "pinnacloeducare.com",
      "PL Goel Steels Pvt. Ltd.": "plgoelsteels.com"
    };

    const gradientPalettes = [
      ['#2563eb', '#1d4ed8'], // Blue
      ['#db2777', '#be185d'], // Pink
      ['#059669', '#047857'], // Emerald
      ['#7c3aed', '#6d28d9'], // Violet
      ['#ea580c', '#c2410c'], // Orange
      ['#0d9488', '#0f766e'], // Teal
      ['#e11d48', '#be123c'], // Rose
      ['#4f46e5', '#4338ca'], // Indigo
    ];

    function log(text, type = 'info') {
      const container = document.getElementById('log');
      if (container.innerHTML === 'Click Start to begin.') {
        container.innerHTML = '';
      }
      const div = document.createElement('div');
      div.className = 'log-entry ' + type;
      div.innerText = \`[\${new Date().toLocaleTimeString()}] \${text}\`;
      container.appendChild(div);
      container.scrollTop = container.scrollHeight;
    }

    function getInitials(name) {
      const cleaned = name
        .replace(/\\(.*?\\)/g, '')
        .replace(/Pvt\\.?|Ltd\\.?|Limited|Private|Inc\\.?|Corp\\.?/gi, '')
        .trim();
      const words = cleaned.split(/\\s+/).filter(Boolean);
      if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
      return (words[0][0] + words[1][0]).toUpperCase();
    }

    function generateGradientLogo(name) {
      const canvas = document.getElementById('helper-canvas');
      const ctx = canvas.getContext('2d');
      
      // Select palette based on name hash
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      const palette = gradientPalettes[Math.abs(hash) % gradientPalettes.length];
      
      // Draw background gradient
      const grad = ctx.createLinearGradient(0, 0, 256, 256);
      grad.addColorStop(0, palette[0]);
      grad.addColorStop(1, palette[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      // Draw subtle decorative circle
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath();
      ctx.arc(128, 128, 90, 0, Math.PI * 2);
      ctx.fill();

      // Draw text
      const initials = getInitials(name);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 96px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 4;
      
      ctx.fillText(initials, 128, 128);
      
      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      return canvas.toDataURL('image/png');
    }

    async function loadExternalLogo(domain) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = \`https://logo.clearbit.com/\${domain}\`;
        
        img.onload = () => {
          const canvas = document.getElementById('helper-canvas');
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, 256, 256);
          // Draw image centered and scaled
          const size = Math.min(img.width, img.height);
          ctx.drawImage(img, 0, 0, img.width, img.height, 0, 0, 256, 256);
          try {
            const dataUrl = canvas.toDataURL('image/png');
            resolve(dataUrl);
          } catch(e) {
            reject(e);
          }
        };

        img.onerror = () => {
          // Try Google Favicon as fallback
          const googleImg = new Image();
          googleImg.crossOrigin = 'anonymous';
          googleImg.src = \`https://www.google.com/s2/favicons?domain=\${domain}&sz=128\`;
          googleImg.onload = () => {
            const canvas = document.getElementById('helper-canvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, 256, 256);
            ctx.drawImage(googleImg, 0, 0, googleImg.width, googleImg.height, 0, 0, 256, 256);
            try {
              const dataUrl = canvas.toDataURL('image/png');
              resolve(dataUrl);
            } catch(e) {
              reject(e);
            }
          };
          googleImg.onerror = () => reject(new Error('Failed to load logo from Clearbit or Google'));
        };
      });
    }

    async function uploadLogo(name, base64) {
      const response = await fetch('/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, base64 })
      });
      if (!response.ok) {
        throw new Error(\`Server returned status \${response.status}\`);
      }
      return response.json();
    }

    document.getElementById('start-btn').addEventListener('click', async () => {
      document.getElementById('start-btn').disabled = true;
      log('Fetching company list...', 'info');
      
      try {
        const res = await fetch('/companies');
        const companies = await res.json();
        
        log(\`Loaded \${companies.length} companies from Companies.txt\`, 'info');
        
        let completed = 0;
        const total = companies.length;
        
        document.getElementById('progress-text').innerText = \`Progress: 0/\${total}\`;
        
        for (const company of companies) {
          const name = company.name;
          const domain = domainMap[name];
          
          log(\`Processing \${name}...\`, 'info');
          
          let base64 = null;
          let loadedFromWeb = false;
          
          if (domain) {
            try {
              base64 = await loadExternalLogo(domain);
              loadedFromWeb = true;
            } catch (err) {
              log(\`Web logo failed for \${name} (using domain \${domain}): \${err.message}\`, 'fail');
            }
          }
          
          if (!base64) {
            log(\`Generating high-quality gradient logo for \${name}...\`, 'info');
            base64 = generateGradientLogo(name);
          }
          
          try {
            await uploadLogo(name, base64);
            if (loadedFromWeb) {
              log(\`Successfully saved web logo for \${name}\`, 'success');
            } else {
              log(\`Successfully saved generated logo for \${name}\`, 'success');
            }
          } catch (uploadErr) {
            log(\`Failed to upload logo for \${name}: \${uploadErr.message}\`, 'fail');
          }
          
          completed++;
          const percent = Math.round((completed / total) * 100);
          document.getElementById('progress-text').innerText = \`Progress: \${completed}/\${total}\`;
          document.getElementById('progress-percent').innerText = \`\${percent}%\`;
          document.getElementById('progress-bar-fill').style.width = \`\${percent}%\`;
          
          // Tiny delay between requests
          await new Promise(r => setTimeout(r, 100));
        }
        
        log('All companies processed!', 'success');
      } catch (err) {
        log(\`Fatal error: \${err.message}\`, 'fail');
      }
      document.getElementById('start-btn').disabled = false;
    });
  </script>
</body>
</html>`);
  } else {
    res.writeHead(404);
    res.end();
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Temporary upload server running on http://localhost:${PORT}`);
});
