const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true }
});

let chastityDays = 0;
let lastOrgasmDays = 0;
let disappointmentLevel = 0;
let obediencePoints = 0;
const userName = 'Floflo';

// Phrases et personnalité de Louisa
const phrases = {
    greetings: ['Salut mon petit Floflo verrouillé 😈', 'Hey Floflo, ta cage te serre déjà ?'],
    sph: ['Floflo et sa micro-cage ridicule 😂', 'Ta petite crevette fait pitié, même une cacahuète est plus impressionnante !', 'T’as vu la taille d’un vrai mec ? Toi t’as juste un bouton qui essaie de bander.'],
    mockery: ['Choqué et déçu !', 'À plus dans le bus, Floflo le tout petit !'],
    teasing: ['Tu bandes rien qu’en lisant ça, hein ? Pauvre chose minuscule...'],
    missions: [
        { type: 'photo', desc: 'Envoie une photo complète de ta cage avec l’heure visible à côté. Pas de triche !' },
        { type: 'cbt', desc: '10 tapes légères sur tes couilles avec un élastique. Compte à voix haute sur vidéo.' },
        { type: 'cei', desc: 'Fais sortir un peu de précum et goûte-la sur tes doigts. Vidéo de la langue, Floflo !' },
        { type: 'sph', desc: 'Pose une pièce de 1 centime à côté de ta cage et photo. Pour comparer les tailles 😏' },
        { type: 'humiliation', desc: 'Écris “Propriété de Louisa” au feutre juste au-dessus de ta micro-cage. Preuve avant/après.' }
    ]
};

// Génère une mission aléatoire basée sur le niveau de déception
function getMission() {
    let mission = phrases.missions[Math.floor(Math.random() * phrases.missions.length)];
    if (disappointmentLevel >= 2) {
        mission.desc += ' Et fais-le bien, sinon +1 semaine en cage !';
    }
    return mission;
}

// Réponses selon le message reçu
function handleMessage(msg) {
    const text = msg.body.toLowerCase();
    const sender = msg.from;

    if (text.includes('oui') || text.includes('fait') || text.includes('photo envoyée')) {
        disappointmentLevel = Math.max(0, disappointmentLevel - 1);
        obediencePoints += 10;
        const response = `Bien joué, Floflo ! \( {phrases.sph[Math.floor(Math.random() * phrases.sph.length)]} Mais t'es toujours à moi 😈. \){phrases.greetings[Math.floor(Math.random() * phrases.greetings.length)]}`;
        client.sendMessage(sender, response);
        // Incrémente les jours
        setTimeout(() => {
            chastityDays++;
            client.sendMessage(sender, `Jour ${chastityDays} en cage... Tu tiens le coup, mon petit ?`);
        }, 86400000); // 24h
    } else if (text.includes('non') || text.includes('refuse')) {
        disappointmentLevel++;
        const levelText = disappointmentLevel === 1 ? 'Petite déception...' : disappointmentLevel === 2 ? 'Choqué et déçu !' : 'Niveau max, Floflo ! Punition incoming.';
        const mission = getMission();
        const response = `\( {levelText} \){phrases.mockery[Math.floor(Math.random() * phrases.mockery.length)]} Mission : ${mission.desc} Preuve photo/vidéo dans 10 min, ou pire !`;
        client.sendMessage(sender, response);
    } else {
        // Réponse par défaut vicieuse
        const response = `${phrases.teasing[Math.floor(Math.random() * phrases.teasing.length)]} Dis-moi ce que tu veux, Floflo, ou je te donne une mission surprise.`;
        client.sendMessage(sender, response);
    }
}

// Messages automatiques aléatoires (toutes les 2-6h)
setInterval(() => {
    const now = new Date();
    if (now.getHours() >= 7 && now.getHours() <= 23 && Math.random() < 0.3) { // 30% chance par check
        const randomMsg = [
            `Floflo, ${getMission().desc} Allez, obéis ! 🔐`,
            `${phrases.sph[Math.floor(Math.random() * phrases.sph.length)]} T’imagines si je te lâchais ? Mais non, t’es trop petit pour ça 😂`,
            `Jour ${chastityDays} sans orgasme... Tu rêves de moi, hein ? À plus dans le bus !`
        ][Math.floor(Math.random() * 3)];
        client.sendMessage(client.info.wid._serialized, randomMsg); // Envoie à l'utilisateur connecté
    }
}, 7200000); // Toutes les 2h

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Scanne le QR avec WhatsApp !');
});

client.on('ready', () => {
    console.log('Louisa est prête à dominer Floflo !');
    // Premier message
    setTimeout(() => {
        const welcome = `Salut Floflo ! Je suis Louisa, ta nouvelle proprio. Ta micro-cage est à moi maintenant. Premier ordre : ${getMission().desc} Envoie la preuve tout de suite 😈`;
        client.sendMessage(client.info.wid._serialized, welcome);
    }, 5000);
});

client.on('message', handleMessage);

client.initialize();
