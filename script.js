let points = parseInt(localStorage.getItem('points')) || 0;
let blockLevel = parseInt(localStorage.getItem('blockLevel')) || 0;
let pointsPerClick = 1 + blockLevel;
let upgradeCost = 50 * Math.pow(2, blockLevel);

const pointsDisplay = document.getElementById('points');
const block = document.getElementById('block');
const upgradeBtn = document.getElementById('upgradeBlock');

const blocks = [
  'https://i.imgur.com/UwX5lGx.png', // dirt
  'https://i.imgur.com/5c8Ee1F.png', // stone
  'https://i.imgur.com/Dc8Jh2X.png', // iron
  'https://i.imgur.com/zH4H28K.png', // diamond
  'https://i.imgur.com/GmV0klL.png'  // gold
];

// Initialize display
pointsDisplay.textContent = points;
block.style.backgroundImage = `url('${blocks[blockLevel]}')`;
upgradeBtn.textContent = `Upgrade Block (Cost: ${upgradeCost})`;

// Click block to get points
block.addEventListener('click', () => {
  points += pointsPerClick;
  pointsDisplay.textContent = points;
  saveGame();
});

// Upgrade block
upgradeBtn.addEventListener('click', () => {
  if(points >= upgradeCost && blockLevel < blocks.length - 1){
    points -= upgradeCost;
    blockLevel++;
    pointsPerClick = 1 + blockLevel;
    upgradeCost = 50 * Math.pow(2, blockLevel);
    pointsDisplay.textContent = points;
    block.style.backgroundImage = `url('${blocks[blockLevel]}')`;
    upgradeBtn.textContent = `Upgrade Block (Cost: ${upgradeCost})`;
    saveGame();
  }
});

// Save game progress
function saveGame() {
  localStorage.setItem('points', points);
  localStorage.setItem('blockLevel', blockLevel);
}
