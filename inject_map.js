const fs = require('fs');

const rondonia = JSON.parse(fs.readFileSync('rondonia.json', 'utf8'));
const pathD = rondonia.path;

const mapHtml = `
            <!-- Interactive Map -->
            <div class="relative w-full max-w-4xl mx-auto mb-20" data-aos="zoom-in" data-aos-delay="100">
                <svg viewBox="0 0 800 600" class="w-full h-auto drop-shadow-2xl" id="rondonia-map">
                    <style>
                        .map-path { fill: #F8FAFC; stroke: #cbd5e1; stroke-width: 2; transition: all 0.3s; }
                        .map-path:hover { fill: #f1f5f9; stroke: #1A4D8F; }
                        .conn-line { stroke: #F9A826; stroke-width: 3; stroke-dasharray: 8, 8; animation: dash 15s linear infinite; }
                        @keyframes dash { to { stroke-dashoffset: -1000; } }
                        
                        .node-group { cursor: pointer; transition: all 0.3s ease; }
                        .node-circle { fill: #0F3460; stroke: #fff; stroke-width: 3; transition: all 0.3s; }
                        .node-group:hover .node-circle { fill: #F9A826; r: 10; }
                        .node-label { font-family: 'Montserrat', sans-serif; font-size: 16px; font-weight: 800; fill: #071830; pointer-events: none; transition: all 0.3s; }
                        .node-group:hover .node-label { fill: #1A4D8F; font-size: 18px; }
                        .node-sub { font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; fill: #64748b; pointer-events: none; }
                        
                        /* Pulse effect */
                        .pulse-circle {
                            fill: none;
                            stroke: #F9A826;
                            stroke-width: 2;
                            animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                        }
                        @keyframes pulse-ring {
                            0% { transform: scale(0.8); opacity: 1; }
                            100% { transform: scale(3); opacity: 0; stroke-width: 0; }
                        }
                    </style>
                    
                    <!-- Rondonia State Path -->
                    <path class="map-path" d="${pathD}"/>
                    
                    <!-- Connections from Ji-Paraná (480, 360) -->
                    <line x1="480" y1="360" x2="220" y2="130" class="conn-line" /> <!-- PVH -->
                    <line x1="480" y1="360" x2="370" y2="250" class="conn-line" /> <!-- Ariquemes -->
                    <line x1="480" y1="360" x2="580" y2="410" class="conn-line" /> <!-- Cacoal -->
                    <line x1="480" y1="360" x2="350" y2="420" class="conn-line" /> <!-- Sao Miguel -->
                    <line x1="480" y1="360" x2="700" y2="520" class="conn-line" /> <!-- Vilhena -->
                    
                    <!-- Nodes -->
                    <!-- Porto Velho -->
                    <g transform="translate(220, 130)" class="node-group">
                        <circle r="8" class="node-circle" />
                        <text x="15" y="4" class="node-label">Porto Velho</text>
                        <text x="15" y="20" class="node-sub">Comitê Estratégico</text>
                    </g>
                    <!-- Ariquemes -->
                    <g transform="translate(370, 250)" class="node-group">
                        <circle r="7" class="node-circle" fill="#1A4D8F" />
                        <text x="-15" y="-10" class="node-label" text-anchor="end">Ariquemes</text>
                        <text x="-15" y="6" class="node-sub" text-anchor="end">Vale do Jamari</text>
                    </g>
                    <!-- Ji-Paraná -->
                    <g transform="translate(480, 360)" class="node-group">
                        <circle r="15" class="pulse-circle" />
                        <circle r="10" class="node-circle" fill="#F9A826" stroke="#0F3460" />
                        <text x="20" y="-10" class="node-label" fill="#1A4D8F">Ji-Paraná</text>
                        <text x="20" y="6" class="node-sub">Base do Interior</text>
                    </g>
                    <!-- Cacoal -->
                    <g transform="translate(580, 410)" class="node-group">
                        <circle r="7" class="node-circle" fill="#1A4D8F" />
                        <text x="15" y="4" class="node-label">Cacoal</text>
                        <text x="15" y="20" class="node-sub">Região do Café</text>
                    </g>
                    <!-- São Miguel do Guaporé -->
                    <g transform="translate(350, 420)" class="node-group">
                        <circle r="7" class="node-circle" fill="#1A4D8F" />
                        <text x="-15" y="4" class="node-label" text-anchor="end">São Miguel do G.</text>
                        <text x="-15" y="20" class="node-sub" text-anchor="end">Vale do Guaporé</text>
                    </g>
                    <!-- Vilhena -->
                    <g transform="translate(700, 520)" class="node-group">
                        <circle r="7" class="node-circle" fill="#1A4D8F" />
                        <text x="-15" y="4" class="node-label" text-anchor="end">Vilhena</text>
                        <text x="-15" y="20" class="node-sub" text-anchor="end">Cone-Sul</text>
                    </g>
                </svg>
            </div>
`;

let html = fs.readFileSync('apresentacao_mobilizacao.html', 'utf8');

const targetStr = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">';
if (html.includes(targetStr)) {
    html = html.replace(targetStr, mapHtml + '\n            ' + targetStr);
    fs.writeFileSync('apresentacao_mobilizacao.html', html);
    console.log('Map injected successfully!');
} else {
    console.log('Target string not found!');
}
