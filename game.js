// 游戏配置
const CONFIG = {
    canvasWidth: 1200,
    canvasHeight: 800,
    targetKills: 2500, // 需要击杀2500个敌人通关
    bossSpawnChance: 0.02, // Boss随机生成概率（每帧2%）
    upgradeKills: 10, // 每击杀10个敌人升级一次
    enemySpawnRate: 3000, // 每3秒生成一批敌人
    enemySpawnCount: 3, // 每次生成的敌人数量
    enemySpawnDistance: 100, // 敌人生成距离屏幕边缘的距离
    
    // 子弹大小配置
    bulletSize: {
        initial: 6,        // 初始子弹大小
        upgrade1: 9,      // 第1次升级后的子弹大小
        upgrade2: 11,     // 第2次升级后的子弹大小
        upgrade3: 12,     // 第3次升级后的子弹大小
    },
    
    // 生命值衰减缓动配置
    healthEasingDuration: 1000, // 生命值衰减动画持续时间（毫秒）
};

// 绘制像素风格血条
function drawPixelHealthBar(ctx, x, y, currentHp, maxHp, isEnemy = false, isHit = false, isHeal = false, pixelsPerHp = 1) {
    // pixelsPerHp: 每多少点生命值显示1个像素（用于压缩血条长度）
    const displayMaxHp = Math.ceil(maxHp / pixelsPerHp);
    const displayCurrentHp = Math.ceil(currentHp / pixelsPerHp);
    
    const pixelSize = 0.8;
    const gap = 0.15;
    const padding = 0.3;
    const borderWidth = 0.5;
    
    // 计算容器尺寸
    const containerWidth = displayMaxHp * pixelSize + (displayMaxHp - 1) * gap + padding * 2;
    const containerHeight = pixelSize + padding * 2;
    
    // 绘制背景容器
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, containerWidth, containerHeight);
    
    // 绘制边框
    ctx.strokeStyle = '#444';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x, y, containerWidth, containerHeight);
    
    // 计算低血量闪烁效果
    const isDanger = currentHp <= 5;
    const blinkTime = Date.now() / 600; // 0.6秒周期
    const blinkBrightness = isDanger && Math.floor(blinkTime) % 2 === 0 ? 1.6 : 1.0;
    
    // 绘制每个像素
    for (let i = 1; i <= displayMaxHp; i++) {
        const pixelX = x + padding + (i - 1) * (pixelSize + gap);
        const pixelY = y + padding;
        
        let pixelColor;
        
        if (i <= displayCurrentHp) {
            // 有生命值的像素
            if (isHit) {
                // 受击闪白
                pixelColor = '#fff';
            } else if (isHeal) {
                // 治疗闪绿
                pixelColor = '#7bff7b';
            } else {
                // 正常颜色
                if (isEnemy) {
                    pixelColor = '#d64545'; // 敌人红色
                } else {
                    pixelColor = '#4caf50'; // 玩家绿色
                }
                
                // 应用低血量闪烁
                if (isDanger && blinkBrightness > 1.0) {
                    const rgb = hexToRgb(pixelColor);
                    if (rgb) {
                        pixelColor = `rgb(${Math.min(255, rgb.r * blinkBrightness)}, ${Math.min(255, rgb.g * blinkBrightness)}, ${Math.min(255, rgb.b * blinkBrightness)})`;
                    }
                }
            }
        } else {
            // 空的生命值像素
            pixelColor = '#000';
        }
        
        ctx.fillStyle = pixelColor;
        ctx.fillRect(pixelX, pixelY, pixelSize, pixelSize);
    }
}

// 绘制像素风格经验值条
function drawPixelExpBar(ctx, x, y, currentExp, maxExp) {
    // 每1点经验值显示1个像素
    const displayMaxExp = Math.ceil(maxExp);
    const displayCurrentExp = Math.ceil(currentExp);
    
    const pixelSize = 0.8;
    const gap = 0.15;
    const padding = 0.3;
    const borderWidth = 0.5;
    
    // 计算容器尺寸
    const containerWidth = displayMaxExp * pixelSize + (displayMaxExp - 1) * gap + padding * 2;
    const containerHeight = pixelSize + padding * 2;
    
    // 绘制背景容器
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, containerWidth, containerHeight);
    
    // 绘制边框
    ctx.strokeStyle = '#444';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x, y, containerWidth, containerHeight);
    
    // 绘制每个像素
    for (let i = 1; i <= displayMaxExp; i++) {
        const pixelX = x + padding + (i - 1) * (pixelSize + gap);
        const pixelY = y + padding;
        
        let pixelColor;
        
        if (i <= displayCurrentExp) {
            // 有经验值的像素（蓝色）
            pixelColor = '#4a90e2';
        } else {
            // 空的经验值像素
            pixelColor = '#000';
        }
        
        ctx.fillStyle = pixelColor;
        ctx.fillRect(pixelX, pixelY, pixelSize, pixelSize);
    }
}

// 绘制像素风格血条（支持缩放）
function drawPixelHealthBarScaled(ctx, x, y, currentHp, maxHp, isEnemy = false, isHit = false, isHeal = false, pixelsPerHp = 1, scale = 1.0, customColor = null) {
    // pixelsPerHp: 每多少点生命值显示1个像素（用于压缩血条长度）
    const displayMaxHp = Math.ceil(maxHp / pixelsPerHp);
    const displayCurrentHp = Math.ceil(currentHp / pixelsPerHp);
    
    const pixelSize = 0.8 * scale;
    const gap = 0.15 * scale;
    const padding = 0.3 * scale;
    const borderWidth = 0.5 * scale;
    
    // 计算容器尺寸
    const containerWidth = displayMaxHp * pixelSize + (displayMaxHp - 1) * gap + padding * 2;
    const containerHeight = pixelSize + padding * 2;
    
    // 绘制背景容器
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, containerWidth, containerHeight);
    
    // 绘制边框
    ctx.strokeStyle = '#444';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x, y, containerWidth, containerHeight);
    
    // 计算低血量闪烁效果
    const isDanger = currentHp <= 5;
    const blinkTime = Date.now() / 600; // 0.6秒周期
    const blinkBrightness = isDanger && Math.floor(blinkTime) % 2 === 0 ? 1.6 : 1.0;
    
    // 绘制每个像素
    for (let i = 1; i <= displayMaxHp; i++) {
        const pixelX = x + padding + (i - 1) * (pixelSize + gap);
        const pixelY = y + padding;
        
        let pixelColor;
        
        if (i <= displayCurrentHp) {
            // 有生命值的像素
            if (isHit) {
                // 受击闪白
                pixelColor = '#fff';
            } else if (isHeal) {
                // 治疗闪绿
                pixelColor = '#7bff7b';
            } else {
                // 正常颜色
                if (customColor !== null) {
                    // 使用自定义颜色
                    pixelColor = customColor;
                } else if (isEnemy) {
                    pixelColor = '#d64545'; // 敌人红色
                } else {
                    pixelColor = '#4caf50'; // 玩家绿色
                }
                
                // 应用低血量闪烁
                if (isDanger && blinkBrightness > 1.0) {
                    const rgb = hexToRgb(pixelColor);
                    if (rgb) {
                        pixelColor = `rgb(${Math.min(255, rgb.r * blinkBrightness)}, ${Math.min(255, rgb.g * blinkBrightness)}, ${Math.min(255, rgb.b * blinkBrightness)})`;
                    }
                }
            }
        } else {
            // 空的生命值像素
            pixelColor = '#000';
        }
        
        ctx.fillStyle = pixelColor;
        ctx.fillRect(pixelX, pixelY, pixelSize, pixelSize);
    }
}

// 绘制像素风格经验值条（支持缩放）
function drawPixelExpBarScaled(ctx, x, y, currentExp, maxExp, scale = 1.0) {
    // 每1点经验值显示1个像素
    const displayMaxExp = Math.ceil(maxExp);
    const displayCurrentExp = Math.ceil(currentExp);
    
    const pixelSize = 0.8 * scale;
    const gap = 0.15 * scale;
    const padding = 0.3 * scale;
    const borderWidth = 0.5 * scale;
    
    // 计算容器尺寸
    const containerWidth = displayMaxExp * pixelSize + (displayMaxExp - 1) * gap + padding * 2;
    const containerHeight = pixelSize + padding * 2;
    
    // 绘制背景容器
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, containerWidth, containerHeight);
    
    // 绘制边框
    ctx.strokeStyle = '#444';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x, y, containerWidth, containerHeight);
    
    // 绘制每个像素
    for (let i = 1; i <= displayMaxExp; i++) {
        const pixelX = x + padding + (i - 1) * (pixelSize + gap);
        const pixelY = y + padding;
        
        let pixelColor;
        
        if (i <= displayCurrentExp) {
            // 有经验值的像素（蓝色）
            pixelColor = '#4a90e2';
        } else {
            // 空的经验值像素
            pixelColor = '#000';
        }
        
        ctx.fillStyle = pixelColor;
        ctx.fillRect(pixelX, pixelY, pixelSize, pixelSize);
    }
}

// 绘制BOSS像素风格血条
function drawBossPixelHealthBar(ctx, x, y, currentHp, maxHp, isHit = false, pixelsPerHp = 10) {
    // BOSS血条：默认每10点生命值1个像素（增大血条）
    // 装甲坦克使用3.75，使1500血量显示400像素（与其他boss一致）
    const displayMaxHp = Math.ceil(maxHp / pixelsPerHp);
    const displayCurrentHp = Math.ceil(currentHp / pixelsPerHp);
    
    const pixelWidth = 0.8; // 像素宽度（增大）
    const pixelHeight = 8; // 像素高度（增大）
    const gap = 0.15;
    const padding = 0.3;
    const borderWidth = 0.5;
    
    // 计算容器尺寸
    const containerWidth = displayMaxHp * pixelWidth + (displayMaxHp - 1) * gap + padding * 2;
    const containerHeight = pixelHeight + padding * 2;
    
    // 绘制背景容器
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y, containerWidth, containerHeight);
    
    // 绘制边框
    ctx.strokeStyle = '#444';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x, y, containerWidth, containerHeight);
    
    // 计算低血量闪烁效果
    const isDanger = currentHp <= maxHp * 0.2; // 20%以下为危险
    const blinkTime = Date.now() / 600; // 0.6秒周期
    const blinkBrightness = isDanger && Math.floor(blinkTime) % 2 === 0 ? 1.6 : 1.0;
    
    // 绘制每个像素
    for (let i = 1; i <= displayMaxHp; i++) {
        const pixelX = x + padding + (i - 1) * (pixelWidth + gap);
        const pixelY = y + padding;
        
        let pixelColor;
        
        if (i <= displayCurrentHp) {
            // 有生命值的像素
            if (isHit) {
                // 受击闪白
                pixelColor = '#fff';
            } else {
                // 正常颜色（BOSS为红色）
                pixelColor = '#d64545';
                
                // 应用低血量闪烁
                if (isDanger && blinkBrightness > 1.0) {
                    const rgb = hexToRgb(pixelColor);
                    if (rgb) {
                        pixelColor = `rgb(${Math.min(255, rgb.r * blinkBrightness)}, ${Math.min(255, rgb.g * blinkBrightness)}, ${Math.min(255, rgb.b * blinkBrightness)})`;
                    }
                }
            }
        } else {
            // 空的生命值像素
            pixelColor = '#000';
        }
        
        ctx.fillStyle = pixelColor;
        ctx.fillRect(pixelX, pixelY, pixelWidth, pixelHeight);
    }
}

// 辅助函数：将十六进制颜色转换为RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// 生命值衰减缓动函数
// 基于CSS linear(0, 1 44.7%, 0.898 51.8%, 0.874 55.1%, 0.866 58.4%, 0.888 64.3%, 1 77.4%, 0.98 84.5%, 1)
function healthEasing(t) {
    // t是0-1之间的进度值
    // 将CSS linear()函数转换为JavaScript函数
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    
    // 定义关键点
    const keyframes = [
        { t: 0, value: 0 },
        { t: 0.447, value: 1 },
        { t: 0.518, value: 0.898 },
        { t: 0.551, value: 0.874 },
        { t: 0.584, value: 0.866 },
        { t: 0.643, value: 0.888 },
        { t: 0.774, value: 1 },
        { t: 0.845, value: 0.98 },
        { t: 1, value: 1 }
    ];
    
    // 找到t所在的两个关键点之间
    for (let i = 0; i < keyframes.length - 1; i++) {
        const current = keyframes[i];
        const next = keyframes[i + 1];
        
        if (t >= current.t && t <= next.t) {
            // 线性插值
            const localT = (t - current.t) / (next.t - current.t);
            return current.value + (next.value - current.value) * localT;
        }
    }
    
    return 1;
}

// 获取canvas和context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = CONFIG.canvasWidth;
canvas.height = CONFIG.canvasHeight;

// 背景图片
let bgImage = new Image();
bgImage.src = 'bg.png';
let bgImageLoaded = false;

bgImage.onload = function() {
    bgImageLoaded = true;
};

bgImage.onerror = function() {
    console.warn('背景图片加载失败，使用默认背景');
    bgImageLoaded = false;
};

// 坦克图片
let tankImage1 = new Image(); // 待机状态
tankImage1.src = 'tank_1.png';
let tankImage1Loaded = false;

tankImage1.onload = function() {
    tankImage1Loaded = true;
};

tankImage1.onerror = function() {
    console.warn('坦克图片1加载失败，使用默认绘制');
    tankImage1Loaded = false;
};

let tankImage2 = new Image(); // 11-20级
tankImage2.src = 'tank_2.png';
let tankImage2Loaded = false;

tankImage2.onload = function() {
    tankImage2Loaded = true;
};

tankImage2.onerror = function() {
    console.warn('坦克图片2加载失败，使用默认绘制');
    tankImage2Loaded = false;
};

let tankImage3 = new Image(); // 21-30级
tankImage3.src = 'tank_3.png';
let tankImage3Loaded = false;

tankImage3.onload = function() {
    tankImage3Loaded = true;
};

tankImage3.onerror = function() {
    console.warn('坦克图片3加载失败，使用默认绘制');
    tankImage3Loaded = false;
};

let tankImage4 = new Image(); // 31-40级
tankImage4.src = 'tank_4.png';
let tankImage4Loaded = false;

tankImage4.onload = function() {
    tankImage4Loaded = true;
};

tankImage4.onerror = function() {
    console.warn('坦克图片4加载失败，使用默认绘制');
    tankImage4Loaded = false;
};

// 子弹图片
let bulletImage1 = new Image(); // 普通子弹
bulletImage1.src = 'bullet_yellow.png';
let bulletImage1Loaded = false;

bulletImage1.onload = function() {
    bulletImage1Loaded = true;
};

bulletImage1.onerror = function() {
    console.warn('子弹图片1加载失败，使用默认绘制');
    bulletImage1Loaded = false;
};

let bulletImage2 = new Image(); // 暴击子弹
bulletImage2.src = 'bullet_red.png';
let bulletImage2Loaded = false;

bulletImage2.onload = function() {
    bulletImage2Loaded = true;
};

bulletImage2.onerror = function() {
    console.warn('子弹图片2加载失败，使用默认绘制');
    bulletImage2Loaded = false;
};

let bulletImage3 = new Image(); // 冰冻子弹
bulletImage3.src = 'bullet_blue.png';
let bulletImage3Loaded = false;

bulletImage3.onload = function() {
    bulletImage3Loaded = true;
};

bulletImage3.onerror = function() {
    console.warn('子弹图片3加载失败，使用默认绘制');
    bulletImage3Loaded = false;
};

// 敌人图片
let enemyImage1 = new Image(); // 初级敌人
enemyImage1.src = 'enemy_1.png';
let enemyImage1Loaded = false;

enemyImage1.onload = function() {
    enemyImage1Loaded = true;
};

enemyImage1.onerror = function() {
    console.warn('敌人图片1加载失败，使用默认绘制');
    enemyImage1Loaded = false;
};

let enemyImage2 = new Image(); // 中级敌人
enemyImage2.src = 'enemy_2.png';
let enemyImage2Loaded = false;

enemyImage2.onload = function() {
    enemyImage2Loaded = true;
};

enemyImage2.onerror = function() {
    console.warn('敌人图片2加载失败，使用默认绘制');
    enemyImage2Loaded = false;
};

let enemyImage3 = new Image(); // 高级敌人
enemyImage3.src = 'enemy_3.png';
let enemyImage3Loaded = false;

enemyImage3.onload = function() {
    enemyImage3Loaded = true;
};

enemyImage3.onerror = function() {
    console.warn('敌人图片3加载失败，使用默认绘制');
    enemyImage3Loaded = false;
};

let enemyImageCold = new Image(); // 冰冻状态的敌人
enemyImageCold.src = 'enemy_cold.png';
let enemyImageColdLoaded = false;

enemyImageCold.onload = function() {
    enemyImageColdLoaded = true;
};

enemyImageCold.onerror = function() {
    console.warn('敌人冰冻图片加载失败，使用默认绘制');
    enemyImageColdLoaded = false;
};

// 敌人子弹图片
let enemyBulletImage1 = new Image(); // 初级敌人子弹
enemyBulletImage1.src = 'enemy_1_bullet.png';
let enemyBulletImage1Loaded = false;

enemyBulletImage1.onload = function() {
    enemyBulletImage1Loaded = true;
};

enemyBulletImage1.onerror = function() {
    console.warn('敌人子弹图片1加载失败，使用默认绘制');
    enemyBulletImage1Loaded = false;
};

let enemyBulletImage2 = new Image(); // 中级敌人子弹
enemyBulletImage2.src = 'enemy_2_bullet.png';
let enemyBulletImage2Loaded = false;

enemyBulletImage2.onload = function() {
    enemyBulletImage2Loaded = true;
};

enemyBulletImage2.onerror = function() {
    console.warn('敌人子弹图片2加载失败，使用默认绘制');
    enemyBulletImage2Loaded = false;
};

let enemyBulletImage3 = new Image(); // 高级敌人子弹
enemyBulletImage3.src = 'enemy_3_bullet.png';
let enemyBulletImage3Loaded = false;

enemyBulletImage3.onload = function() {
    enemyBulletImage3Loaded = true;
};

enemyBulletImage3.onerror = function() {
    console.warn('敌人子弹图片3加载失败，使用默认绘制');
    enemyBulletImage3Loaded = false;
};

// Boss图片（复用enemy图片）
let bossImage4 = new Image(); // 弹幕坦克Boss
bossImage4.src = 'enemy_4.png';
let bossImage4Loaded = false;

bossImage4.onload = function() {
    bossImage4Loaded = true;
};

bossImage4.onerror = function() {
    console.warn('Boss图片4加载失败，使用默认绘制');
    bossImage4Loaded = false;
};

let bossImage5 = new Image(); // 冲撞坦克Boss
bossImage5.src = 'enemy_5.png';
let bossImage5Loaded = false;

bossImage5.onload = function() {
    bossImage5Loaded = true;
};

bossImage5.onerror = function() {
    console.warn('Boss图片5加载失败，使用默认绘制');
    bossImage5Loaded = false;
};

// Boss子弹图片
let bossBulletImage4 = new Image(); // 弹幕坦克Boss子弹
bossBulletImage4.src = 'enemy_4_bullet.png';
let bossBulletImage4Loaded = false;

bossBulletImage4.onload = function() {
    bossBulletImage4Loaded = true;
};

bossBulletImage4.onerror = function() {
    console.warn('Boss子弹图片4加载失败，使用默认绘制');
    bossBulletImage4Loaded = false;
};

let bossBulletImage5 = new Image(); // 冲撞坦克Boss子弹
bossBulletImage5.src = 'enemy_5_bullet.png';
let bossBulletImage5Loaded = false;

bossBulletImage5.onload = function() {
    bossBulletImage5Loaded = true;
};

bossBulletImage5.onerror = function() {
    console.warn('Boss子弹图片5加载失败，使用默认绘制');
    bossBulletImage5Loaded = false;
};

// 道具图片
let itemImageHealth = new Image(); // 回复生命值道具
itemImageHealth.src = 'item_health.png';
let itemImageHealthLoaded = false;

itemImageHealth.onload = function() {
    itemImageHealthLoaded = true;
};

itemImageHealth.onerror = function() {
    console.warn('道具图片-生命值加载失败，使用默认绘制');
    itemImageHealthLoaded = false;
};

let itemImageCriticalStrike = new Image(); // 暴击子弹道具
itemImageCriticalStrike.src = 'item_critical_strike.png';
let itemImageCriticalStrikeLoaded = false;

itemImageCriticalStrike.onload = function() {
    itemImageCriticalStrikeLoaded = true;
};

itemImageCriticalStrike.onerror = function() {
    console.warn('道具图片-暴击子弹加载失败，使用默认绘制');
    itemImageCriticalStrikeLoaded = false;
};

let itemImageColdBullet = new Image(); // 冰冻子弹道具
itemImageColdBullet.src = 'item_cold_bullet.png';
let itemImageColdBulletLoaded = false;

itemImageColdBullet.onload = function() {
    itemImageColdBulletLoaded = true;
};

itemImageColdBullet.onerror = function() {
    console.warn('道具图片-冰冻子弹加载失败，使用默认绘制');
    itemImageColdBulletLoaded = false;
};

let itemImageSpread = new Image(); // 子弹扩散道具
itemImageSpread.src = 'item_spread.png';
let itemImageSpreadLoaded = false;

itemImageSpread.onload = function() {
    itemImageSpreadLoaded = true;
};

itemImageSpread.onerror = function() {
    console.warn('道具图片-子弹扩散加载失败，使用默认绘制');
    itemImageSpreadLoaded = false;
};

// 音频
// 背景音乐
let bgm = new Audio('bgm.mp3');
bgm.loop = true; // 循环播放
bgm.volume = 0.4; // 音量设置为40%
let bgmStarted = false; // 背景音乐是否已启动

// 启动背景音乐（只在游戏已开始时调用）
function startBGM() {
    if (!gameState.started || gameState.paused) return; // 如果游戏未开始或已暂停，不播放
    
    bgm.play().then(() => {
        bgmStarted = true;
    }).catch(err => {
        console.warn('背景音乐播放失败:', err);
    });
}

// 游戏状态
let gameState = {
    running: false, // 游戏是否运行中
    started: false, // 游戏是否已开始
    paused: false, // 暂停状态
    kills: 0,
    level: 1,
    lastUpgradeKills: 0,
    lastEnemySpawn: 0,
    experience: 0, // 当前经验值
    lastUpgradeExp: 0, // 上次升级时的经验值
    bossKills: 0, // Boss击杀计数
    lastBossSpawnTime: 0, // 上次生成Boss的时间
    startTime: 0, // 游戏开始时间（毫秒）
    pauseStartTime: 0, // 暂停开始时间（毫秒）
    totalPauseTime: 0 // 总暂停时间（毫秒）
};

// 坦克类
class Tank {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.baseWidth = 40;
        this.baseHeight = 40;
        this.width = 40;
        this.height = 40;
        this.baseSpeed = 2.5; // 基础移动速度
        this.speed = 2.5;
        this.angle = 0;
        this.health = 100;
        this.maxHealth = 100;
        this.displayHealth = 100; // 显示生命值（用于缓动动画）
        this.healthAnimationStart = null; // 生命值动画开始时间
        this.healthAnimationStartValue = 100; // 生命值动画开始值
        this.isHit = false; // 受击状态
        this.isHeal = false; // 治疗状态
        this.hitTimer = 0; // 受击计时器
        this.healTimer = 0; // 治疗计时器
        
        // 武器属性
        this.damage = 70; // 每发子弹70伤害（初始伤害提高）
        this.bulletCount = 1; // 单次发射子弹数量
        this.baseFireRate = 500; // 基础射击间隔（毫秒）
        this.fireRate = 500; // 当前射击间隔（毫秒）
        this.lastFireTime = 0;
        this.bulletSpeed = 8;
        this.bulletSize = CONFIG.bulletSize.initial; // 子弹大小
        this.bulletSpread = 0; // 子弹扩散角度
        this.fullCircleShoot = false; // 是否全方位射击
        this.upgradeLevel = 0; // 升级等级
        
        // 道具效果
        this.hasSpread = false; // 子弹扩散效果
        this.spreadStack = 0; // 子弹扩散叠加次数（最多2次）
        this.spreadDuration = 0; // 子弹扩散持续时间
        this.hasFreeze = false; // 冰冻子弹效果
        this.freezeDuration = 0; // 冰冻持续时间
        this.lastFreezeShootTime = 0; // 上次冰冻子弹射击时间
        this.hasCrit = false; // 暴击效果
        this.critDuration = 0; // 暴击持续时间
        this.critStack = 0; // 暴击叠加次数
        this.hasBounce = false; // 子弹反弹效果
        this.bounceStack = 0; // 反弹叠加次数
        this.bounceDuration = 0; // 反弹持续时间（毫秒）
        this.hasPenetrate = false; // 子弹穿透效果
        this.penetrateStack = 0; // 穿透叠加次数
        this.hasLowHealthBoost = false; // 低生命值加速效果
        this.lowHealthBoostStack = 0; // 低生命值加速叠加次数
        
        // 开火动画效果
        this.muzzleFlash = null; // 炮口闪光效果
        this.recoilOffset = 0; // 后坐力偏移
        
        // 移动动画效果
        this.isMoving = false; // 是否正在移动
        this.moveAnimationTime = 0; // 移动动画时间
        this.lastX = x; // 上一帧的x位置
        this.lastY = y; // 上一帧的y位置
    }
    
    update() {
        // WASD控制移动
        let dx = 0;
        let dy = 0;
        
        // 键盘控制
        if (keys['w'] || keys['ArrowUp']) dy -= 1;
        if (keys['s'] || keys['ArrowDown']) dy += 1;
        if (keys['a'] || keys['ArrowLeft']) dx -= 1;
        if (keys['d'] || keys['ArrowRight']) dx += 1;
        
        // 摇杆控制（如果摇杆有输入，优先使用摇杆）
        if (joystickInput.x !== 0 || joystickInput.y !== 0) {
            dx = joystickInput.x;
            dy = joystickInput.y;
        }
        
        // 归一化对角线移动
        if (dx !== 0 && dy !== 0) {
            dx *= 0.707;
            dy *= 0.707;
        }
        
        // 检测是否在移动
        const wasMoving = this.isMoving;
        this.isMoving = dx !== 0 || dy !== 0;
        
        // 更新移动动画时间
        if (this.isMoving) {
            this.moveAnimationTime += 16; // 假设60fps，每帧约16ms
        } else {
            // 停止移动时，逐渐减少动画时间
            this.moveAnimationTime *= 0.9;
            if (this.moveAnimationTime < 1) {
                this.moveAnimationTime = 0;
            }
        }
        
        // 根据是否移动调整射速：移动时射速下降，静止时保持原射速
        // 移动时射速为静止时的1.5倍（射速变慢）
        const moveFireRateMultiplier = this.isMoving ? 1.5 : 1.0;
        
        // 低生命值加速效果（根据叠加次数增强）
        if (this.hasLowHealthBoost && this.health / this.maxHealth <= 0.5) {
            const boostMultiplier = 1 + (this.lowHealthBoostStack * 0.3); // 每次叠加增加30%效果
            this.speed = this.baseSpeed * 1.2 * boostMultiplier; // 移速加快
            this.fireRate = this.baseFireRate * (0.5 / boostMultiplier) * moveFireRateMultiplier; // 射速加快，但仍受移动影响
        } else {
            // 正常状态：根据移动状态调整速度
            this.speed = this.baseSpeed;
            this.fireRate = this.baseFireRate * moveFireRateMultiplier;
        }
        
        this.x += dx * this.speed;
        this.y += dy * this.speed;
        
        // 边界限制
        this.x = Math.max(this.width / 2, Math.min(CONFIG.canvasWidth - this.width / 2, this.x));
        this.y = Math.max(this.height / 2, Math.min(CONFIG.canvasHeight - this.height / 2, this.y));
        
        // 计算朝向准星的角度（用于射击方向）
        const crosshairDx = crosshair.x - this.x;
        const crosshairDy = crosshair.y - this.y;
        if (crosshairDx !== 0 || crosshairDy !== 0) {
            this.angle = Math.atan2(crosshairDy, crosshairDx);
        }
        
        // 自动射击
        const now = Date.now();
        if (now - this.lastFireTime >= this.fireRate) {
            this.shoot();
            this.lastFireTime = now;
            // 触发开火动画效果
            this.triggerMuzzleFlash();
            this.triggerRecoil();
        }
        
        // 冰冻子弹独立射击系统（每3秒射击一次）
        if (this.hasFreeze && now - this.lastFreezeShootTime >= 3000) {
            this.shootFreezeBullet();
            this.lastFreezeShootTime = now;
        }
        
        // 更新开火动画效果
        this.updateMuzzleFlash(now);
        this.updateRecoil(now);
        
        // 更新道具持续时间
        if (this.hasBounce) {
            this.bounceDuration -= 16; // 假设60fps，每帧约16ms
            if (this.bounceDuration <= 0) {
                this.hasBounce = false;
                this.bounceStack = 0; // 重置叠加次数
            }
        }
        
        // 保存当前位置用于下一帧比较
        this.lastX = this.x;
        this.lastY = this.y;
        
        // 更新显示生命值（使用缓动函数）
        this.updateDisplayHealth();
    }
    
    updateDisplayHealth() {
        const now = Date.now();
        
        // 如果实际生命值发生变化
        if (this.displayHealth !== this.health) {
            // 如果生命值增加，立即更新（不使用缓动）
            if (this.health > this.displayHealth) {
                this.displayHealth = this.health;
                this.healthAnimationStart = null;
            } else {
                // 如果生命值减少，使用缓动动画
                if (this.healthAnimationStart === null) {
                    this.healthAnimationStart = now;
                    this.healthAnimationStartValue = this.displayHealth;
                }
                
                const elapsed = now - this.healthAnimationStart;
                const progress = Math.min(1, elapsed / CONFIG.healthEasingDuration);
                const easedProgress = healthEasing(progress);
                
                // 计算目标生命值和起始生命值的差值
                const healthDiff = this.health - this.healthAnimationStartValue;
                this.displayHealth = this.healthAnimationStartValue + healthDiff * easedProgress;
                
                // 如果动画完成，重置
                if (progress >= 1) {
                    this.displayHealth = this.health;
                    this.healthAnimationStart = null;
                }
            }
        } else {
            // 如果生命值没有变化，重置动画状态
            this.healthAnimationStart = null;
        }
    }
    
    shoot() {
        const isCrit = this.hasCrit && this.critDuration > 0;
        // 暴击伤害：1次叠加=2倍，2次叠加=4倍
        const critMultiplier = isCrit ? Math.pow(2, this.critStack) : 1;
        const actualDamage = this.damage * critMultiplier;
        
        // 计算炮口位置（子弹发射位置）
        const muzzleOffset = this.width / 2 + 15; // 炮口距离坦克中心的距离
        const muzzleX = this.x + Math.cos(this.angle) * muzzleOffset;
        const muzzleY = this.y + Math.sin(this.angle) * muzzleOffset;
        
        if (this.fullCircleShoot) {
            // 全方位发射导弹
            const missileCount = 8;
            for (let i = 0; i < missileCount; i++) {
                const angle = (Math.PI * 2 / missileCount) * i;
                // 子弹大小使用固定值，不再随坦克体型动态变化（避免过大）
                const dynamicBulletSize = this.bulletSize;
                bullets.push(new Bullet(
                    muzzleX,
                    muzzleY,
                    angle,
                    this.bulletSpeed,
                    actualDamage,
                    dynamicBulletSize,
                    false, // 普通子弹不再有冰冻效果
                    isCrit,
                    this.hasBounce,
                    this.hasPenetrate,
                    this.bounceStack || 1, // 最大反弹次数
                    this.penetrateStack || 1 // 最大穿透次数
                ));
            }
        } else {
            // 正常射击
            let angleStep = 0;
            let bulletCount = this.bulletCount;
            
            // 如果有扩散道具，根据叠加次数增加子弹数量和扩散角度
            if (this.hasSpread && this.spreadStack > 0) {
                // 1次叠加：3发子弹，30度扩散
                // 2次叠加：5发子弹，45度扩散
                if (this.spreadStack >= 2) {
                    bulletCount = Math.max(5, bulletCount);
                    angleStep = Math.PI / 4; // 45度扩散
                } else {
                    bulletCount = Math.max(3, bulletCount);
                    angleStep = Math.PI / 6; // 30度扩散
                }
            } else if (this.bulletSpread > 0) {
                angleStep = this.bulletSpread / (this.bulletCount - 1 || 1);
            } else if (this.bulletCount > 1) {
                angleStep = Math.PI / 8;
            }
            
            const startAngle = this.angle - (angleStep * (bulletCount - 1) / 2);
            
            for (let i = 0; i < bulletCount; i++) {
                const bulletAngle = startAngle + (angleStep * i);
                // 子弹大小使用固定值，不再随坦克体型动态变化（避免过大）
                const dynamicBulletSize = this.bulletSize;
                bullets.push(new Bullet(
                    muzzleX,
                    muzzleY,
                    bulletAngle,
                    this.bulletSpeed,
                    actualDamage,
                    dynamicBulletSize,
                    false, // 普通子弹不再有冰冻效果
                    isCrit,
                    this.hasBounce,
                    this.hasPenetrate,
                    this.bounceStack || 1, // 最大反弹次数
                    this.penetrateStack || 1 // 最大穿透次数
                ));
            }
        }
        
        // 更新道具持续时间
        if (this.hasSpread) {
            this.spreadDuration -= this.fireRate;
            if (this.spreadDuration <= 0) {
                this.hasSpread = false;
                this.spreadStack = 0;
            }
        }
        if (this.hasCrit) {
            this.critDuration -= this.fireRate;
            if (this.critDuration <= 0) {
                this.hasCrit = false;
                this.critStack = 0; // 重置叠加次数
            }
        }
    }
    
    // 冰冻子弹独立射击方法
    shootFreezeBullet() {
        const muzzleOffset = this.width / 2 + 15;
        const muzzleX = this.x + Math.cos(this.angle) * muzzleOffset;
        const muzzleY = this.y + Math.sin(this.angle) * muzzleOffset;
        // 冰冻子弹大小使用固定值，不再随坦克体型动态变化（避免过大）
        const dynamicBulletSize = this.bulletSize;
        
        bullets.push(new Bullet(
            muzzleX,
            muzzleY,
            this.angle,
            this.bulletSpeed,
            this.damage,
            dynamicBulletSize,
            true, // 冰冻子弹
            false,
            false,
            false,
            0, // 冰冻子弹无反弹
            0 // 冰冻子弹无穿透
        ));
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 移动动画效果：上下浮动和轻微倾斜
        let moveOffsetY = 0;
        let moveRotation = 0;
        
        if (this.moveAnimationTime > 0) {
            // 上下浮动效果（模拟履带震动，降低抖动程度）
            moveOffsetY = Math.sin(this.moveAnimationTime / 50) * 0.8; // 从1.5降低到0.8
            
            // 轻微倾斜效果（模拟移动时的惯性，降低抖动程度）
            moveRotation = Math.sin(this.moveAnimationTime / 80) * 0.025; // 从0.05降低到0.025
        }
        
        // 应用移动动画偏移
        ctx.translate(0, moveOffsetY);
        
        // 应用旋转（先应用移动倾斜，再应用朝向角度）
        ctx.rotate(this.angle + moveRotation);
        
        // 应用后坐力偏移
        const recoilX = Math.cos(this.angle + Math.PI) * this.recoilOffset;
        const recoilY = Math.sin(this.angle + Math.PI) * this.recoilOffset;
        ctx.translate(recoilX, recoilY);
        
        // 根据等级选择坦克图片
        // 0-10级使用tank_1.png, 11-20级使用tank_2.png, 21-30级使用tank_3.png, 31+级使用tank_4.png
        let currentTankImage = null;
        let currentTankImageLoaded = false;
        
        if (this.upgradeLevel <= 10) {
            currentTankImage = tankImage1;
            currentTankImageLoaded = tankImage1Loaded;
        } else if (this.upgradeLevel <= 20) {
            currentTankImage = tankImage2;
            currentTankImageLoaded = tankImage2Loaded;
        } else if (this.upgradeLevel <= 30) {
            currentTankImage = tankImage3;
            currentTankImageLoaded = tankImage3Loaded;
        } else {
            currentTankImage = tankImage4;
            currentTankImageLoaded = tankImage4Loaded;
        }
        
        // 绘制坦克
        if (currentTankImageLoaded && currentTankImage) {
            // 使用图片绘制坦克
            ctx.drawImage(currentTankImage, -this.width / 2, -this.height / 2, this.width, this.height);
        } else {
            // 如果图片未加载，使用默认绘制
            // 坦克主体
            ctx.fillStyle = '#4CAF50';
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
            
            // 坦克炮管
            ctx.fillStyle = '#2E7D32';
            ctx.fillRect(this.width / 2 - 5, -5, 30, 10);
            
            // 坦克装饰
            ctx.fillStyle = '#66BB6A';
            ctx.fillRect(-this.width / 2 + 5, -this.height / 2 + 5, this.width - 10, this.height - 10);
        }
        
        ctx.restore();
        
        // 绘制炮口闪光效果
        this.drawMuzzleFlash();
        
        // 不再绘制玩家头上的血条（血条显示在左上角UI中）
    }
    
    takeDamage(amount) {
        // 确保伤害值是有效数字
        const damage = isNaN(amount) || amount <= 0 ? 0 : amount;
        this.health -= damage;
        // 触发受击效果
        this.isHit = true;
        this.hitTimer = 70; // 70ms受击闪烁时间
        if (this.health <= 0) {
            this.health = 0;
            gameState.running = false;
            showGameOver(false);
        }
        // 确保生命值不是NaN
        if (isNaN(this.health)) {
            this.health = this.maxHealth;
        }
    }
    
    heal(amount) {
        const oldHealth = this.health;
        this.health = Math.min(this.maxHealth, this.health + amount);
        if (this.health > oldHealth) {
            // 触发治疗效果
            this.isHeal = true;
            this.healTimer = 70; // 70ms治疗闪烁时间
        }
    }
    
    // 触发炮口闪光
    triggerMuzzleFlash() {
        this.muzzleFlash = {
            active: true,
            startTime: Date.now(),
            duration: 100, // 闪光持续时间100ms
            intensity: 1.0
        };
    }
    
    // 更新炮口闪光
    updateMuzzleFlash(now) {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            const elapsed = now - this.muzzleFlash.startTime;
            if (elapsed >= this.muzzleFlash.duration) {
                this.muzzleFlash.active = false;
            } else {
                // 闪光强度逐渐减弱
                this.muzzleFlash.intensity = 1 - (elapsed / this.muzzleFlash.duration);
            }
        }
    }
    
    // 绘制炮口闪光
    drawMuzzleFlash() {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            ctx.save();
            
            // 计算炮口位置
            const muzzleX = this.x + Math.cos(this.angle) * (this.width / 2 + 20);
            const muzzleY = this.y + Math.sin(this.angle) * (this.width / 2 + 20);
            
            // 绘制闪光外层（橙色/黄色）
            const outerRadius = 15 * this.muzzleFlash.intensity;
            const gradient1 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, outerRadius);
            gradient1.addColorStop(0, `rgba(255, 200, 0, ${0.8 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(0.5, `rgba(255, 150, 0, ${0.5 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(1, `rgba(255, 100, 0, 0)`);
            ctx.fillStyle = gradient1;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, outerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            // 绘制闪光内层（白色/黄色）
            const innerRadius = 8 * this.muzzleFlash.intensity;
            const gradient2 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, innerRadius);
            gradient2.addColorStop(0, `rgba(255, 255, 255, ${this.muzzleFlash.intensity})`);
            gradient2.addColorStop(0.5, `rgba(255, 255, 200, ${0.7 * this.muzzleFlash.intensity})`);
            gradient2.addColorStop(1, `rgba(255, 200, 0, 0)`);
            ctx.fillStyle = gradient2;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, innerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            // 绘制炮口火焰形状（椭圆形，朝向射击方向）
            ctx.save();
            ctx.translate(muzzleX, muzzleY);
            ctx.rotate(this.angle);
            const flameWidth = 12 * this.muzzleFlash.intensity;
            const flameHeight = 8 * this.muzzleFlash.intensity;
            const flameGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, flameWidth);
            flameGradient.addColorStop(0, `rgba(255, 255, 255, ${this.muzzleFlash.intensity})`);
            flameGradient.addColorStop(0.3, `rgba(255, 200, 0, ${0.8 * this.muzzleFlash.intensity})`);
            flameGradient.addColorStop(0.6, `rgba(255, 100, 0, ${0.5 * this.muzzleFlash.intensity})`);
            flameGradient.addColorStop(1, `rgba(255, 50, 0, 0)`);
            ctx.fillStyle = flameGradient;
            ctx.beginPath();
            ctx.ellipse(flameWidth / 2, 0, flameWidth, flameHeight, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            
            ctx.restore();
        }
    }
    
    // 触发后坐力
    triggerRecoil() {
        this.recoilOffset = 3; // 后坐力偏移量
    }
    
    // 更新后坐力
    updateRecoil(now) {
        if (this.recoilOffset > 0) {
            // 后坐力逐渐恢复
            this.recoilOffset *= 0.85; // 每帧减少15%
            if (this.recoilOffset < 0.1) {
                this.recoilOffset = 0;
            }
        }
    }
}

// 敌人类型
const EnemyType = {
    BASIC: { health: 50, baseDamage: 5, color: '#FF6B6B', size: 25, speed: 1.0, score: 1 },
    MEDIUM: { health: 100, baseDamage: 10, color: '#FFA500', size: 30, speed: 1.2, score: 2 },
    ADVANCED: { health: 200, baseDamage: 15, color: '#9C27B0', size: 35, speed: 1.5, score: 3 },
};

// Boss类型
const BossType = {
    ARMOR: 'ARMOR',      // 装甲坦克Boss
    LIFESTEAL: 'LIFESTEAL', // 吸血坦克Boss
    SPLIT: 'SPLIT',      // 分裂坦克Boss
    CHARGE: 'CHARGE',    // 冲撞坦克Boss
    BARRAGE: 'BARRAGE'   // 弹幕坦克Boss
};

// 计算敌人实际伤害（随等级增强）
function getEnemyDamage(type, level) {
    const damageMultiplier = 1 + (level - 1) * 0.2; // 每级增加20%伤害
    return Math.floor(type.baseDamage * damageMultiplier);
}

// 计算敌人实际生命值（随击杀数增强，越后期越难打）
function getEnemyHealth(type, kills) {
    // 每击杀50个敌人，敌人生命值增加20%
    const healthMultiplier = 1 + Math.floor(kills / 50) * 0.2;
    return Math.floor(type.health * healthMultiplier);
}

// 敌人类
class Enemy {
    constructor(x, y, type = EnemyType.BASIC) {
        this.x = x;
        this.y = y;
        this.type = type;
        // 根据击杀数计算生命值，越后期越难打
        const calculatedHealth = getEnemyHealth(type, gameState.kills);
        this.maxHealth = calculatedHealth;
        this.health = calculatedHealth;
        this.displayHealth = calculatedHealth; // 显示生命值（用于缓动动画）
        this.healthAnimationStart = null; // 生命值动画开始时间
        this.healthAnimationStartValue = calculatedHealth; // 生命值动画开始值
        this.isHit = false; // 受击状态
        this.hitTimer = 0; // 受击计时器
        this.damage = getEnemyDamage(type, gameState.level); // 根据等级计算伤害
        this.size = type.size;
        this.baseSpeed = type.speed;
        this.speed = type.speed;
        this.color = type.color;
        this.score = type.score;
        this.isFrozen = false; // 是否被冰冻
        this.freezeTime = 0; // 冰冻剩余时间
        this.lastDamageTime = null; // 上次造成伤害的时间
        
        // 射击属性
        this.fireRate = 2000; // 射击间隔（毫秒），2秒一次
        this.lastFireTime = 0;
        this.bulletSpeed = 4; // 敌人子弹速度
        this.bulletDamage = this.damage * 0.5; // 子弹伤害为碰撞伤害的一半（使用计算后的damage）
        
        // 攻击动画效果
        this.muzzleFlash = null; // 炮口闪光效果
        this.angle = 0; // 敌人朝向角度
        
        // 移动动画效果
        this.isMoving = false; // 是否正在移动
        this.moveAnimationTime = 0; // 移动动画时间
        this.lastX = x; // 上一帧的x位置
        this.lastY = y; // 上一帧的y位置
    }
    
    update() {
        // 更新冰冻状态
        if (this.isFrozen) {
            this.freezeTime -= 16; // 假设60fps，每帧约16ms
            if (this.freezeTime <= 0) {
                this.isFrozen = false;
                this.speed = this.baseSpeed;
            } else {
                this.speed = 0; // 冰冻时无法移动
            }
        }
        
        // 朝向坦克移动（如果未被冰冻）
        if (!this.isFrozen) {
            const dx = tank.x - this.x;
            const dy = tank.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minDistance = 150; // 最小距离，给玩家躲避子弹的空间
            
            // 只有当距离大于最小距离时才移动
            if (dist > minDistance && dist > 0) {
                this.x += (dx / dist) * this.speed;
                this.y += (dy / dist) * this.speed;
                // 计算朝向坦克的角度
                this.angle = Math.atan2(dy, dx);
            } else if (dist > 0) {
                // 即使不移动也要更新角度
                this.angle = Math.atan2(dy, dx);
            }
            
            // 碰撞检测 - 敌人碰到坦克
            const collisionDist = this.size / 2 + tank.width / 2;
            if (dist < collisionDist) {
                // 每60帧造成一次伤害（约每秒一次）
                if (!this.lastDamageTime) {
                    this.lastDamageTime = Date.now();
                }
                const now = Date.now();
                if (now - this.lastDamageTime >= 1000) {
                    tank.takeDamage(this.damage);
                    this.lastDamageTime = now;
                }
            } else {
                this.lastDamageTime = null;
            }
            
            // 敌人射击
            const now = Date.now();
            if (now - this.lastFireTime >= this.fireRate && dist > 0) {
                this.shoot();
                this.lastFireTime = now;
                // 触发攻击动画效果
                this.triggerMuzzleFlash();
            }
            
            // 更新攻击动画效果
            this.updateMuzzleFlash(now);
        }
        
        // 检测是否在移动
        const currentX = this.x;
        const currentY = this.y;
        this.isMoving = (currentX !== this.lastX || currentY !== this.lastY);
        
        // 更新移动动画时间
        if (this.isMoving) {
            this.moveAnimationTime += 16; // 假设60fps，每帧约16ms
        } else {
            // 停止移动时，逐渐减少动画时间
            this.moveAnimationTime *= 0.9;
            if (this.moveAnimationTime < 1) {
                this.moveAnimationTime = 0;
            }
        }
        
        // 保存当前位置用于下一帧比较
        this.lastX = currentX;
        this.lastY = currentY;
        
        // 更新受击计时器
        if (this.hitTimer > 0) {
            this.hitTimer -= 16; // 假设60fps
            if (this.hitTimer <= 0) {
                this.isHit = false;
            }
        }
        
        // 更新显示生命值（使用缓动函数）
        this.updateDisplayHealth();
    }
    
    updateDisplayHealth() {
        const now = Date.now();
        
        // 如果实际生命值发生变化
        if (this.displayHealth !== this.health) {
            // 如果生命值增加，立即更新（不使用缓动）
            if (this.health > this.displayHealth) {
                this.displayHealth = this.health;
                this.healthAnimationStart = null;
            } else {
                // 如果生命值减少，使用缓动动画
                if (this.healthAnimationStart === null) {
                    this.healthAnimationStart = now;
                    this.healthAnimationStartValue = this.displayHealth;
                }
                
                const elapsed = now - this.healthAnimationStart;
                const progress = Math.min(1, elapsed / CONFIG.healthEasingDuration);
                const easedProgress = healthEasing(progress);
                
                // 计算目标生命值和起始生命值的差值
                const healthDiff = this.health - this.healthAnimationStartValue;
                this.displayHealth = this.healthAnimationStartValue + healthDiff * easedProgress;
                
                // 如果动画完成，重置
                if (progress >= 1) {
                    this.displayHealth = this.health;
                    this.healthAnimationStart = null;
                }
            }
        } else {
            // 如果生命值没有变化，重置动画状态
            this.healthAnimationStart = null;
        }
    }
    
    shoot() {
        // 发射子弹（使用已计算的angle）
        enemyBullets.push(new EnemyBullet(
            this.x,
            this.y,
            this.angle,
            this.bulletSpeed,
            this.bulletDamage,
            this.type // 传递敌人类型
        ));
    }
    
    // 触发炮口闪光
    triggerMuzzleFlash() {
        this.muzzleFlash = {
            active: true,
            startTime: Date.now(),
            duration: 100, // 闪光持续时间100ms
            intensity: 1.0
        };
    }
    
    // 更新炮口闪光
    updateMuzzleFlash(now) {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            const elapsed = now - this.muzzleFlash.startTime;
            if (elapsed >= this.muzzleFlash.duration) {
                this.muzzleFlash.active = false;
            } else {
                // 闪光强度逐渐减弱
                this.muzzleFlash.intensity = 1 - (elapsed / this.muzzleFlash.duration);
            }
        }
    }
    
    // 绘制炮口闪光
    drawMuzzleFlash() {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            ctx.save();
            
            // 计算炮口位置
            const muzzleX = this.x + Math.cos(this.angle) * (this.size / 2 + 10);
            const muzzleY = this.y + Math.sin(this.angle) * (this.size / 2 + 10);
            
            // 绘制闪光外层（橙色/红色）
            const outerRadius = 10 * this.muzzleFlash.intensity;
            const gradient1 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, outerRadius);
            gradient1.addColorStop(0, `rgba(255, 100, 0, ${0.8 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(0.5, `rgba(255, 50, 0, ${0.5 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(1, `rgba(255, 0, 0, 0)`);
            ctx.fillStyle = gradient1;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, outerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            // 绘制闪光内层（白色/黄色）
            const innerRadius = 5 * this.muzzleFlash.intensity;
            const gradient2 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, innerRadius);
            gradient2.addColorStop(0, `rgba(255, 255, 255, ${this.muzzleFlash.intensity})`);
            gradient2.addColorStop(0.5, `rgba(255, 200, 100, ${0.7 * this.muzzleFlash.intensity})`);
            gradient2.addColorStop(1, `rgba(255, 100, 0, 0)`);
            ctx.fillStyle = gradient2;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, innerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 移动动画效果：移除抖动，直接应用朝向角度
        ctx.rotate(this.angle);
        
        // 根据敌人类型和状态选择图片
        let currentEnemyImage = null;
        let currentEnemyImageLoaded = false;
        
        // 如果被冰冻，使用冰冻图片
        if (this.isFrozen && enemyImageColdLoaded) {
            currentEnemyImage = enemyImageCold;
            currentEnemyImageLoaded = true;
        } else if (this.type === EnemyType.BASIC && enemyImage1Loaded) {
            currentEnemyImage = enemyImage1;
            currentEnemyImageLoaded = true;
        } else if (this.type === EnemyType.MEDIUM && enemyImage2Loaded) {
            currentEnemyImage = enemyImage2;
            currentEnemyImageLoaded = true;
        } else if (this.type === EnemyType.ADVANCED && enemyImage3Loaded) {
            currentEnemyImage = enemyImage3;
            currentEnemyImageLoaded = true;
        }
        
        // 绘制敌人
        if (currentEnemyImageLoaded && currentEnemyImage) {
            // 使用图片绘制敌人
            ctx.drawImage(currentEnemyImage, -this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            // 使用默认绘制（其他类型或图片未加载）
            // 敌人主体
            ctx.fillStyle = this.isFrozen ? '#87CEEB' : this.color; // 冰冻时变蓝色
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
            
            // 敌人边框
            ctx.strokeStyle = this.isFrozen ? '#00BFFF' : '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
        }
        
        ctx.restore();
        
        // 绘制炮口闪光效果
        this.drawMuzzleFlash();
        
        // 绘制敌人血条（在敌人头上，像素风格，根据敌人类型和实际生命值动态调整压缩比例）
        const currentHp = Math.ceil(this.displayHealth);
        const maxHp = this.maxHealth;
        // 根据敌人类型设置基础压缩比例
        let basePixelsPerHp = 1; // 默认不压缩
        if (this.type === EnemyType.BASIC) {
            basePixelsPerHp = 2; // 初级敌人：缩短一点（每2点生命值1个像素）
        } else if (this.type === EnemyType.MEDIUM) {
            basePixelsPerHp = 5; // 中级敌人：大幅缩短（每5点生命值1个像素）
        } else if (this.type === EnemyType.ADVANCED) {
            basePixelsPerHp = 10; // 高级敌人：大幅缩短（每10点生命值1个像素）
        }
        // 根据实际生命值动态调整压缩比例，限制血条最大长度
        // 目标：血条最多显示约40-50个像素
        const maxDisplayPixels = 45;
        let pixelsPerHp = basePixelsPerHp;
        if (maxHp / basePixelsPerHp > maxDisplayPixels) {
            // 如果按基础压缩比例会超过最大长度，增加压缩比例
            pixelsPerHp = Math.ceil(maxHp / maxDisplayPixels);
        }
        const displayMaxHp = Math.ceil(maxHp / pixelsPerHp);
        const pixelSize = 0.8;
        const gap = 0.15;
        const padding = 0.3;
        const barWidth = displayMaxHp * pixelSize + (displayMaxHp - 1) * gap + padding * 2;
        const barX = this.x - barWidth / 2; // 居中计算
        const barY = this.y - this.size / 2 - 15;
        drawPixelHealthBar(ctx, barX, barY, currentHp, maxHp, true, this.isHit, false, pixelsPerHp);
    }
    
    takeDamage(amount) {
        this.health -= amount;
        // 触发受击效果
        this.isHit = true;
        this.hitTimer = 70; // 70ms受击闪烁时间
        return this.health <= 0;
    }
}

// 分裂Boss的小坦克类
class SplitTankMinion {
    constructor(x, y, parentBoss) {
        this.x = x;
        this.y = y;
        this.parentBoss = parentBoss;
        this.maxHealth = 200;
        this.health = 200;
        this.size = 25;
        this.speed = 1.5;
        this.color = '#9C27B0';
        this.angle = 0;
        this.lastDamageTime = null; // 上次造成伤害的时间
        
        // 射击属性
        this.fireRate = 1500; // 射击间隔（毫秒），1.5秒一次
        this.lastFireTime = 0;
        this.bulletSpeed = 3.5;
        this.bulletDamage = 15;
        this.damage = 20; // 碰撞伤害
        
        // 射击动画效果
        this.muzzleFlash = null; // 炮口闪光效果
        
        // 移动动画效果
        this.isMoving = false; // 是否正在移动
        this.moveAnimationTime = 0; // 移动动画时间
        this.lastX = x; // 上一帧的x位置
        this.lastY = y; // 上一帧的y位置
    }
    
    update() {
        // 如果父Boss不存在，小坦克仍然可以行动
        const hasParent = this.parentBoss && this.parentBoss.health > 0;
        
        // 朝向玩家移动
        const dx = tank.x - this.x;
        const dy = tank.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 0) {
            this.angle = Math.atan2(dy, dx);
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // 检测是否在移动
        const currentX = this.x;
        const currentY = this.y;
        this.isMoving = (currentX !== this.lastX || currentY !== this.lastY);
        
        // 更新移动动画时间
        if (this.isMoving) {
            this.moveAnimationTime += 16; // 假设60fps，每帧约16ms
        } else {
            // 停止移动时，逐渐减少动画时间
            this.moveAnimationTime *= 0.9;
            if (this.moveAnimationTime < 1) {
                this.moveAnimationTime = 0;
            }
        }
        
        // 保存当前位置用于下一帧比较
        this.lastX = currentX;
        this.lastY = currentY;
        
        // 碰撞伤害
        const collisionDist = this.size / 2 + tank.width / 2;
        if (dist < collisionDist) {
            if (!this.lastDamageTime) {
                this.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - this.lastDamageTime >= 1000) {
                tank.takeDamage(this.damage);
                this.lastDamageTime = now;
            }
        } else {
            this.lastDamageTime = null;
        }
        
        // 射击
        const now = Date.now();
        if (dist > 0 && now - this.lastFireTime >= this.fireRate) {
            this.shoot();
            this.lastFireTime = now;
            // 触发攻击动画效果
            this.triggerMuzzleFlash();
        }
        
        // 更新攻击动画效果
        this.updateMuzzleFlash(now);
        
        return this.health > 0;
    }
    
    shoot() {
        // 发射子弹（使用已计算的angle）
        enemyBullets.push(new EnemyBullet(
            this.x,
            this.y,
            this.angle,
            this.bulletSpeed,
            this.bulletDamage,
            EnemyType.ADVANCED, // 保持兼容性
            BossType.SPLIT // 传递分裂Boss类型
        ));
    }
    
    // 触发炮口闪光
    triggerMuzzleFlash() {
        this.muzzleFlash = {
            active: true,
            startTime: Date.now(),
            duration: 100, // 闪光持续时间100ms
            intensity: 1.0
        };
    }
    
    // 更新炮口闪光
    updateMuzzleFlash(now) {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            const elapsed = now - this.muzzleFlash.startTime;
            if (elapsed >= this.muzzleFlash.duration) {
                this.muzzleFlash.active = false;
            } else {
                // 闪光强度逐渐减弱
                this.muzzleFlash.intensity = 1 - (elapsed / this.muzzleFlash.duration);
            }
        }
    }
    
    // 绘制炮口闪光
    drawMuzzleFlash() {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            ctx.save();
            
            // 计算炮口位置
            const muzzleX = this.x + Math.cos(this.angle) * (this.size / 2 + 10);
            const muzzleY = this.y + Math.sin(this.angle) * (this.size / 2 + 10);
            
            // 绘制闪光外层（橙色/红色）
            const outerRadius = 8 * this.muzzleFlash.intensity;
            const gradient1 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, outerRadius);
            gradient1.addColorStop(0, `rgba(255, 100, 0, ${0.8 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(0.5, `rgba(255, 50, 0, ${0.5 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(1, `rgba(255, 0, 0, 0)`);
            ctx.fillStyle = gradient1;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, outerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            // 绘制闪光内层（白色/黄色）
            const innerRadius = 4 * this.muzzleFlash.intensity;
            const gradient2 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, innerRadius);
            gradient2.addColorStop(0, `rgba(255, 255, 255, ${this.muzzleFlash.intensity})`);
            gradient2.addColorStop(0.5, `rgba(255, 200, 100, ${0.7 * this.muzzleFlash.intensity})`);
            gradient2.addColorStop(1, `rgba(255, 100, 0, 0)`);
            ctx.fillStyle = gradient2;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, innerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 移动动画效果：移除抖动，直接应用朝向角度
        ctx.rotate(this.angle);
        
        // 使用相同的图片（enemyImage3）
        if (enemyImage3Loaded) {
            // 使用图片绘制小坦克
            ctx.drawImage(enemyImage3, -this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            // 如果图片未加载，使用默认绘制
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        ctx.restore();
        
        // 绘制炮口闪光效果
        this.drawMuzzleFlash();
    }
    
    takeDamage(amount) {
        this.health -= amount;
        return this.health <= 0;
    }
}

// 小型坦克类（玩家辅助坦克）
class MiniTank {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 20; // 小型坦克大小为原坦克的一半
        this.height = 20;
        this.speed = 3;
        this.angle = 0;
        this.fireRate = 500;
        this.lastFireTime = 0;
        this.bulletSpeed = 8;
        this.damage = 50;
        this.bulletSize = 6;
        this.followDistance = 60; // 跟随距离
    }
    
    update() {
        // 跟随主角坦克
        const dx = tank.x - this.x;
        const dy = tank.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > this.followDistance) {
            // 移动到跟随位置
            const angle = Math.atan2(dy, dx);
            this.x += Math.cos(angle) * this.speed;
            this.y += Math.sin(angle) * this.speed;
        }
        
        // 计算朝向准星的角度
        const crosshairDx = crosshair.x - this.x;
        const crosshairDy = crosshair.y - this.y;
        if (crosshairDx !== 0 || crosshairDy !== 0) {
            this.angle = Math.atan2(crosshairDy, crosshairDx);
        }
        
        // 自动射击
        const now = Date.now();
        if (now - this.lastFireTime >= this.fireRate) {
            this.shoot();
            this.lastFireTime = now;
        }
    }
    
    shoot() {
        const muzzleOffset = this.width / 2 + 10;
        const muzzleX = this.x + Math.cos(this.angle) * muzzleOffset;
        const muzzleY = this.y + Math.sin(this.angle) * muzzleOffset;
        
        // 子弹大小使用固定值，不再随坦克体型动态变化（避免过大）
        const dynamicBulletSize = this.bulletSize;
        bullets.push(new Bullet(
            muzzleX,
            muzzleY,
            this.angle,
            this.bulletSpeed,
            this.damage,
            dynamicBulletSize,
            false,
            false,
            tank.hasBounce,
            tank.hasPenetrate,
            tank.bounceStack || 1, // 最大反弹次数
            tank.penetrateStack || 1 // 最大穿透次数
        ));
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        // 使用主角坦克的图片（缩小版）
        let currentTankImage = null;
        let currentTankImageLoaded = false;
        
        if (tankImage1Loaded) {
            currentTankImage = tankImage1;
            currentTankImageLoaded = true;
        }
        
        if (currentTankImageLoaded && currentTankImage) {
            ctx.drawImage(currentTankImage, -this.width / 2, -this.height / 2, this.width, this.height);
        } else {
            // 默认绘制
            ctx.fillStyle = '#4CAF50';
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
            ctx.strokeStyle = '#2E7D32';
            ctx.lineWidth = 2;
            ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);
        }
        
        ctx.restore();
    }
}

// Boss类
class Boss {
    constructor(x, y, type = BossType.ARMOR) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.angle = 0; // Boss朝向角度
        
        // 根据类型设置属性
        switch(type) {
            case BossType.ARMOR:
                this.maxHealth = 1500; // 生命值
                this.health = 1500;
                this.speed = 0.4;
                this.size = 65;
                this.color = '#8B4513'; // 棕色
                this.name = '装甲坦克';
                this.bulletFireRate = 3000; // 3秒一发，给玩家充足反应时间
                this.bulletSpeed = 3.5;
                this.bulletDamage = 28; // 降低伤害
                break;
            case BossType.LIFESTEAL:
                this.maxHealth = 4500; // 生命值控制在4000-5000之间
                this.health = 4500;
                this.speed = 0.9;
                this.size = 60;
                this.color = '#DC143C'; // 深红色
                this.name = '吸血坦克';
                this.bulletFireRate = 2500; // 2.5秒一发，给玩家反应时间
                this.bulletSpeed = 4;
                this.bulletDamage = 24; // 降低伤害
                this.isHealing = false; // 是否正在回血
                this.lastHitTime = 0; // 上次击中玩家的时间
                break;
            case BossType.SPLIT:
                this.maxHealth = 4200; // 生命值控制在4000-5000之间
                this.health = 4200;
                this.speed = 0.8;
                this.size = 60;
                this.color = '#9C27B0'; // 紫色
                this.name = '分裂坦克';
                this.bulletFireRate = 2500; // 2.5秒一发，给玩家反应时间
                this.bulletSpeed = 3.8;
                this.bulletDamage = 22; // 降低伤害
                break;
            case BossType.CHARGE:
                this.maxHealth = 4800; // 生命值控制在4000-5000之间
                this.health = 4800;
                this.baseSpeed = 1.2;
                this.speed = 1.2;
                this.size = 70;
                this.color = '#FF4500'; // 橙红色
                this.name = '冲撞坦克';
                this.bulletFireRate = 3000; // 不常用子弹
                this.bulletSpeed = 5;
                this.bulletDamage = 32; // 降低伤害
                this.chargeSpeed = 5.5; // 降低冲撞速度，给玩家更多反应时间
                this.chargeDirection = 0;
                this.chargeState = 'charging'; // charging: 蓄力, dashing: 冲撞
                this.chargeTime = 0;
                this.chargeDuration = 1500; // 蓄力1.5秒
                break;
            case BossType.BARRAGE:
                this.maxHealth = 4400; // 生命值控制在4000-5000之间
                this.health = 4400;
                this.speed = 0.6;
                this.size = 55;
                this.color = '#00CED1'; // 深青色
                this.name = '弹幕坦克';
                this.bulletFireRate = 1500; // 1.5秒一发，给玩家反应时间
                this.bulletSpeed = 4.5;
                this.bulletDamage = 18; // 降低伤害
                this.rotationAngle = 0; // 旋转角度
                this.rotationSpeed = 0.08; // 旋转速度
                this.shootAngle = 0; // 当前射击角度
                break;
        }
        
        this.displayHealth = this.maxHealth;
        this.healthAnimationStart = null;
        this.healthAnimationStartValue = this.maxHealth;
        this.isHit = false;
        this.hitTimer = 0;
        this.damage = 30; // 降低碰撞伤害
        this.score = 10;
        this.lastDamageTime = null;
        this.pulseOffset = 0;
        this.lastFireTime = 0;
        
        // 射击动画效果
        this.muzzleFlash = null; // 炮口闪光效果
        
        // 移动动画效果
        this.isMoving = false; // 是否正在移动
        this.moveAnimationTime = 0; // 移动动画时间
        this.lastX = x; // 上一帧的x位置
        this.lastY = y; // 上一帧的y位置
    }
    
    update() {
        const dx = tank.x - this.x;
        const dy = tank.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 0) {
            this.angle = Math.atan2(dy, dx);
        }
        
        // 根据类型执行不同的更新逻辑
        switch(this.type) {
            case BossType.ARMOR:
                this.updateArmor(dist, dx, dy);
                break;
            case BossType.LIFESTEAL:
                this.updateLifesteal(dist, dx, dy);
                break;
            case BossType.SPLIT:
                this.updateSplit(dist, dx, dy);
                break;
            case BossType.CHARGE:
                this.updateCharge(dist, dx, dy);
                break;
            case BossType.BARRAGE:
                this.updateBarrage(dist, dx, dy);
                break;
        }
        
        // 检测是否在移动
        const wasMoving = this.isMoving;
        const currentX = this.x;
        const currentY = this.y;
        this.isMoving = (currentX !== this.lastX || currentY !== this.lastY);
        
        // 更新移动动画时间
        if (this.isMoving) {
            this.moveAnimationTime += 16; // 假设60fps，每帧约16ms
        } else {
            // 停止移动时，逐渐减少动画时间
            this.moveAnimationTime *= 0.9;
            if (this.moveAnimationTime < 1) {
                this.moveAnimationTime = 0;
            }
        }
        
        // 保存当前位置用于下一帧比较
        this.lastX = currentX;
        this.lastY = currentY;
        
        // 更新受击计时器
        if (this.hitTimer > 0) {
            this.hitTimer -= 16;
            if (this.hitTimer <= 0) {
                this.isHit = false;
            }
        }
        
        // 更新显示生命值
        this.updateDisplayHealth();
        
        // 更新脉冲效果
        this.pulseOffset = Math.sin(Date.now() / 200) * 3;
        
        // 更新射击动画效果
        this.updateMuzzleFlash(Date.now());
    }
    
    // 装甲Boss更新
    updateArmor(dist, dx, dy) {
        // 慢速移动，保持最小距离
        const minDistance = 180; // 最小距离
        if (dist > minDistance && dist > 0) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // 碰撞伤害
        const collisionDist = this.size / 2 + tank.width / 2;
        if (dist < collisionDist) {
            if (!this.lastDamageTime) {
                this.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - this.lastDamageTime >= 1000) {
                tank.takeDamage(this.damage);
                this.lastDamageTime = now;
            }
        } else {
            this.lastDamageTime = null;
        }
        
        // 射击
        const now = Date.now();
        if (dist > 0 && now - this.lastFireTime >= this.bulletFireRate) {
            this.shootBullet(this.angle);
            this.lastFireTime = now;
        }
    }
    
    // 吸血Boss更新
    updateLifesteal(dist, dx, dy) {
        // 移动，保持最小距离
        const minDistance = 180; // 最小距离
        if (dist > minDistance && dist > 0) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // 碰撞伤害
        const collisionDist = this.size / 2 + tank.width / 2;
        if (dist < collisionDist) {
            if (!this.lastDamageTime) {
                this.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - this.lastDamageTime >= 1000) {
                const damage = this.damage;
                tank.takeDamage(damage);
                // 回血（最大生命值的5%）
                const healAmount = this.maxHealth * 0.05;
                this.health = Math.min(this.maxHealth, this.health + healAmount);
                this.isHealing = true;
                this.lastHitTime = now;
                this.lastDamageTime = now;
            }
        } else {
            this.lastDamageTime = null;
        }
        
        // 如果3秒内没有击中玩家，停止回血状态
        const now = Date.now();
        if (this.isHealing && now - this.lastHitTime > 3000) {
            this.isHealing = false;
        }
        
        // 射击
        if (dist > 0 && now - this.lastFireTime >= this.bulletFireRate) {
            this.shootBullet(this.angle);
            this.lastFireTime = now;
        }
    }
    
    // 分裂Boss更新
    updateSplit(dist, dx, dy) {
        // 移动，保持最小距离
        const minDistance = 180; // 最小距离
        if (dist > minDistance && dist > 0) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // 碰撞伤害
        const collisionDist = this.size / 2 + tank.width / 2;
        if (dist < collisionDist) {
            if (!this.lastDamageTime) {
                this.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - this.lastDamageTime >= 1000) {
                tank.takeDamage(this.damage);
                this.lastDamageTime = now;
            }
        } else {
            this.lastDamageTime = null;
        }
        
        // 射击
        const now = Date.now();
        if (dist > 0 && now - this.lastFireTime >= this.bulletFireRate) {
            this.shootBullet(this.angle);
            this.lastFireTime = now;
        }
    }
    
    // 分裂函数（每次受到伤害时调用）
    split() {
        // 生成1个小坦克
        const angle = Math.random() * Math.PI * 2;
        const offset = 50;
        const minionX = this.x + Math.cos(angle) * offset;
        const minionY = this.y + Math.sin(angle) * offset;
        splitTankMinions.push(new SplitTankMinion(minionX, minionY, this));
    }
    
    // 冲撞Boss更新
    updateCharge(dist, dx, dy) {
        const now = Date.now();
        
        if (this.chargeState === 'charging') {
            // 蓄力阶段，停止移动，朝向玩家
            if (dist > 0) {
                // 更新朝向玩家的角度
                this.angle = Math.atan2(dy, dx);
            }
            
            // 检查是否开始蓄力
            if (this.chargeTime === 0) {
                this.chargeTime = now;
            }
            
            // 蓄力完成后，计算冲撞方向并开始冲撞
            if (now - this.chargeTime >= this.chargeDuration) {
                if (dist > 0) {
                    this.chargeDirection = Math.atan2(dy, dx);
                    this.angle = this.chargeDirection;
                }
                this.chargeState = 'dashing';
                this.chargeTime = 0;
            }
        } else if (this.chargeState === 'dashing') {
            // 冲撞阶段，往计算好的方向冲撞
            this.x += Math.cos(this.chargeDirection) * this.chargeSpeed;
            this.y += Math.sin(this.chargeDirection) * this.chargeSpeed;
            this.angle = this.chargeDirection;
            
            // 检查是否撞墙
            let hitWall = false;
            if (this.x < this.size/2) {
                this.x = this.size/2;
                hitWall = true;
            } else if (this.x > CONFIG.canvasWidth - this.size/2) {
                this.x = CONFIG.canvasWidth - this.size/2;
                hitWall = true;
            }
            if (this.y < this.size/2) {
                this.y = this.size/2;
                hitWall = true;
            } else if (this.y > CONFIG.canvasHeight - this.size/2) {
                this.y = CONFIG.canvasHeight - this.size/2;
                hitWall = true;
            }
            
            // 如果撞墙，重新进入蓄力状态
            if (hitWall) {
                this.chargeState = 'charging';
                this.chargeTime = now;
            }
            
            // 碰撞伤害（冲撞时伤害更高）
            const collisionDist = this.size / 2 + tank.width / 2;
            if (dist < collisionDist) {
                if (!this.lastDamageTime) {
                    this.lastDamageTime = now;
                }
                if (now - this.lastDamageTime >= 500) {
                    tank.takeDamage(this.damage * 2); // 冲撞伤害翻倍
                    this.lastDamageTime = now;
                }
            }
        }
    }
    
    // 弹幕Boss更新
    updateBarrage(dist, dx, dy) {
        // 慢速移动向玩家，保持最小距离
        const minDistance = 200; // 增加最小距离，给玩家更多躲避弹幕的空间
        if (dist > minDistance && dist > 0) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }
        
        // 碰撞伤害
        const collisionDist = this.size / 2 + tank.width / 2;
        if (dist < collisionDist) {
            if (!this.lastDamageTime) {
                this.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - this.lastDamageTime >= 1000) {
                tank.takeDamage(this.damage);
                this.lastDamageTime = now;
            }
        } else {
            this.lastDamageTime = null;
        }
        
        // 旋转射击
        const now = Date.now();
        this.rotationAngle += this.rotationSpeed;
        if (now - this.lastFireTime >= this.bulletFireRate) {
            this.shootBullet(this.rotationAngle);
            this.lastFireTime = now;
            this.rotationAngle += this.rotationSpeed * 2; // 每次射击后稍微增加角度
        }
    }
    
    // 发射子弹
    shootBullet(angle) {
        // 触发射击动画
        this.triggerMuzzleFlash();
        
        // 计算炮口位置（与drawMuzzleFlash中的位置一致）
        const muzzleX = this.x + Math.cos(this.angle) * (this.size / 2 + 15);
        const muzzleY = this.y + Math.sin(this.angle) * (this.size / 2 + 15);
        
        // 分裂boss保持原来的单方向射击，其他boss向四面八方发射
        if (this.type === BossType.SPLIT) {
            // 分裂boss：从炮口位置单方向射击
            enemyBullets.push(new EnemyBullet(
                muzzleX,
                muzzleY,
                this.angle,
                this.bulletSpeed,
                this.bulletDamage,
                EnemyType.ADVANCED, // 保持兼容性
                this.type // 传递Boss类型
            ));
        } else {
            // 其他boss：从炮口位置向四面八方发射（8个方向）
            const bulletCount = 8;
            for (let i = 0; i < bulletCount; i++) {
                const bulletAngle = (Math.PI * 2 / bulletCount) * i;
                enemyBullets.push(new EnemyBullet(
                    muzzleX,
                    muzzleY,
                    bulletAngle,
                    this.bulletSpeed,
                    this.bulletDamage,
                    EnemyType.ADVANCED, // 保持兼容性
                    this.type // 传递Boss类型
                ));
            }
        }
    }
    
    // 触发炮口闪光
    triggerMuzzleFlash() {
        this.muzzleFlash = {
            active: true,
            startTime: Date.now(),
            duration: 150, // 闪光持续时间150ms
            intensity: 1.0
        };
    }
    
    // 更新炮口闪光
    updateMuzzleFlash(now) {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            const elapsed = now - this.muzzleFlash.startTime;
            if (elapsed >= this.muzzleFlash.duration) {
                this.muzzleFlash.active = false;
            } else {
                // 闪光强度逐渐减弱
                this.muzzleFlash.intensity = 1 - (elapsed / this.muzzleFlash.duration);
            }
        }
    }
    
    // 绘制炮口闪光
    drawMuzzleFlash() {
        if (this.muzzleFlash && this.muzzleFlash.active) {
            ctx.save();
            
            // 计算炮口位置
            const muzzleX = this.x + Math.cos(this.angle) * (this.size / 2 + 15);
            const muzzleY = this.y + Math.sin(this.angle) * (this.size / 2 + 15);
            
            // 绘制闪光外层（橙色/红色）
            const outerRadius = 15 * this.muzzleFlash.intensity;
            const gradient1 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, outerRadius);
            gradient1.addColorStop(0, `rgba(255, 150, 0, ${0.9 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(0.5, `rgba(255, 100, 0, ${0.6 * this.muzzleFlash.intensity})`);
            gradient1.addColorStop(1, `rgba(255, 50, 0, 0)`);
            ctx.fillStyle = gradient1;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, outerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            // 绘制闪光内层（白色/黄色）
            const innerRadius = 8 * this.muzzleFlash.intensity;
            const gradient2 = ctx.createRadialGradient(muzzleX, muzzleY, 0, muzzleX, muzzleY, innerRadius);
            gradient2.addColorStop(0, `rgba(255, 255, 255, ${this.muzzleFlash.intensity})`);
            gradient2.addColorStop(0.5, `rgba(255, 220, 150, ${0.8 * this.muzzleFlash.intensity})`);
            gradient2.addColorStop(1, `rgba(255, 150, 0, 0)`);
            ctx.fillStyle = gradient2;
            ctx.beginPath();
            ctx.arc(muzzleX, muzzleY, innerRadius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    updateDisplayHealth() {
        const now = Date.now();
        
        if (this.displayHealth !== this.health) {
            if (this.health > this.displayHealth) {
                this.displayHealth = this.health;
                this.healthAnimationStart = null;
            } else {
                if (this.healthAnimationStart === null) {
                    this.healthAnimationStart = now;
                    this.healthAnimationStartValue = this.displayHealth;
                }
                
                const elapsed = now - this.healthAnimationStart;
                const progress = Math.min(1, elapsed / CONFIG.healthEasingDuration);
                const easedProgress = healthEasing(progress);
                
                const healthDiff = this.health - this.healthAnimationStartValue;
                this.displayHealth = this.healthAnimationStartValue + healthDiff * easedProgress;
                
                if (progress >= 1) {
                    this.displayHealth = this.health;
                    this.healthAnimationStart = null;
                }
            }
        } else {
            this.healthAnimationStart = null;
        }
    }
    
    draw() {
        const pulseSize = this.size / 2 + this.pulseOffset;
        
        
        // 根据Boss类型选择图片
        let currentBossImage = null;
        let currentBossImageLoaded = false;
        
        if (this.type === BossType.ARMOR && enemyImage1Loaded) {
            currentBossImage = enemyImage1;
            currentBossImageLoaded = true;
        } else if (this.type === BossType.LIFESTEAL && enemyImage2Loaded) {
            currentBossImage = enemyImage2;
            currentBossImageLoaded = true;
        } else if (this.type === BossType.SPLIT && enemyImage3Loaded) {
            currentBossImage = enemyImage3;
            currentBossImageLoaded = true;
        } else if (this.type === BossType.BARRAGE && bossImage4Loaded) {
            currentBossImage = bossImage4;
            currentBossImageLoaded = true;
        } else if (this.type === BossType.CHARGE && bossImage5Loaded) {
            currentBossImage = bossImage5;
            currentBossImageLoaded = true;
        }
        
        // 绘制Boss主体
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 移动动画效果：移除抖动，直接应用朝向角度
        ctx.rotate(this.angle);
        
        if (currentBossImageLoaded && currentBossImage) {
            // 使用图片绘制Boss
            ctx.drawImage(currentBossImage, -pulseSize, -pulseSize, pulseSize * 2, pulseSize * 2);
        } else {
            // 如果图片未加载，使用默认绘制
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(0, 0, pulseSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Boss边框
            ctx.strokeStyle = '#FF0000';
            ctx.lineWidth = 4;
            ctx.stroke();
            
            // Boss内部装饰
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, pulseSize * 0.7, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.restore();
        
        // 绘制射击动画
        this.drawMuzzleFlash();
        
    }
    
    takeDamage(amount, bulletAngle = null) {
        // 装甲Boss：正面减伤70%，背后伤害150%
        if (this.type === BossType.ARMOR && bulletAngle !== null) {
            const hitAngle = Math.atan2(Math.sin(bulletAngle - this.angle), Math.cos(bulletAngle - this.angle));
            const isFront = Math.abs(hitAngle) < Math.PI / 2; // 前方180度
            if (isFront) {
                amount *= 0.3; // 正面只受30%伤害
            } else {
                amount *= 1.5; // 背后受150%伤害
            }
        }
        
        // 分裂坦克：每次受到伤害时分裂
        if (this.type === BossType.SPLIT) {
            this.split();
        }
        
        this.health -= amount;
        this.isHit = true;
        this.hitTimer = 70;
        return this.health <= 0;
    }
}

// 子弹类
class Bullet {
    constructor(x, y, angle, speed, damage, radius = 10, isFreeze = false, isCrit = false, hasBounce = false, hasPenetrate = false, maxBounceCount = 1, maxPenetrateCount = 1) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.damage = damage;
        this.radius = radius;
        this.isFreeze = isFreeze; // 冰冻子弹
        this.isCrit = isCrit; // 暴击子弹
        this.hasBounce = hasBounce; // 反弹效果
        this.bounceCount = 0; // 反弹次数
        this.maxBounceCount = maxBounceCount; // 最大反弹次数
        this.hasPenetrate = hasPenetrate; // 穿透效果
        this.penetrateCount = 0; // 穿透敌人数量
        this.maxPenetrateCount = maxPenetrateCount; // 最大穿透次数
    }
    
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        
        // 反弹逻辑
        if (this.hasBounce && this.bounceCount < this.maxBounceCount) {
            // 检测是否撞击边界
            if (this.x - this.radius <= 0 || this.x + this.radius >= CONFIG.canvasWidth) {
                // 撞击左右边界，反转x方向
                this.angle = Math.PI - this.angle;
                this.bounceCount++;
            } else if (this.y - this.radius <= 0 || this.y + this.radius >= CONFIG.canvasHeight) {
                // 撞击上下边界，反转y方向
                this.angle = -this.angle;
                this.bounceCount++;
            }
        }
    }
    
    draw() {
        // 根据子弹类型选择图片
        let currentImage = null;
        let imageLoaded = false;
        
        if (this.isCrit && bulletImage2Loaded) {
            // 暴击子弹使用 bullet_red.png
            currentImage = bulletImage2;
            imageLoaded = true;
        } else if (this.isFreeze && bulletImage3Loaded) {
            // 冰冻子弹使用 bullet_blue.png
            currentImage = bulletImage3;
            imageLoaded = true;
        } else if (bulletImage1Loaded) {
            // 普通子弹使用 bullet_yellow.png
            currentImage = bulletImage1;
            imageLoaded = true;
        }
        
        if (imageLoaded && currentImage) {
            // 使用图片绘制子弹
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle); // 根据移动方向旋转
            const size = this.radius * 2; // 显示尺寸
            ctx.drawImage(currentImage, -size / 2, -size / 2, size, size);
            ctx.restore();
            
        } else {
            // 如果图片未加载，使用默认绘制
            if (this.isCrit) {
                ctx.fillStyle = '#FF0000'; // 暴击子弹为红色
                ctx.strokeStyle = '#FF6B6B';
            } else if (this.isFreeze) {
                ctx.fillStyle = '#00BFFF'; // 冰冻子弹为蓝色
                ctx.strokeStyle = '#87CEEB';
            } else {
                ctx.fillStyle = '#FFD700'; // 普通子弹为金色
                ctx.strokeStyle = '#FFA500';
            }
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.lineWidth = 2;
            ctx.stroke();
            
        }
    }
    
    isOffScreen() {
        return this.x < 0 || this.x > CONFIG.canvasWidth ||
               this.y < 0 || this.y > CONFIG.canvasHeight;
    }
}

// 敌人子弹类
class EnemyBullet {
    constructor(x, y, angle, speed, damage, enemyType = EnemyType.BASIC, bossType = null) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.damage = damage;
        this.radius = 6;
        this.isPlayerBullet = false; // 标记为敌人子弹
        this.enemyType = enemyType; // 敌人类型
        this.bossType = bossType; // Boss类型（如果来自Boss）
    }
    
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
    }
    
    draw() {
        // 根据Boss类型或敌人类型选择子弹图片
        let currentBulletImage = null;
        let currentBulletImageLoaded = false;
        
        if (this.bossType) {
            // 如果是Boss子弹，根据Boss类型选择图片
            if (this.bossType === BossType.ARMOR && enemyBulletImage1Loaded) {
                currentBulletImage = enemyBulletImage1;
                currentBulletImageLoaded = true;
            } else if (this.bossType === BossType.LIFESTEAL && enemyBulletImage2Loaded) {
                currentBulletImage = enemyBulletImage2;
                currentBulletImageLoaded = true;
            } else if (this.bossType === BossType.SPLIT && enemyBulletImage3Loaded) {
                currentBulletImage = enemyBulletImage3;
                currentBulletImageLoaded = true;
            } else if (this.bossType === BossType.BARRAGE && bossBulletImage4Loaded) {
                currentBulletImage = bossBulletImage4;
                currentBulletImageLoaded = true;
            } else if (this.bossType === BossType.CHARGE && bossBulletImage5Loaded) {
                currentBulletImage = bossBulletImage5;
                currentBulletImageLoaded = true;
            }
        } else {
            // 普通敌人子弹
            if (this.enemyType === EnemyType.BASIC && enemyBulletImage1Loaded) {
                currentBulletImage = enemyBulletImage1;
                currentBulletImageLoaded = true;
            } else if (this.enemyType === EnemyType.MEDIUM && enemyBulletImage2Loaded) {
                currentBulletImage = enemyBulletImage2;
                currentBulletImageLoaded = true;
            } else if (this.enemyType === EnemyType.ADVANCED && enemyBulletImage3Loaded) {
                currentBulletImage = enemyBulletImage3;
                currentBulletImageLoaded = true;
            }
        }
        
        // 使用图片绘制敌人子弹
        if (currentBulletImageLoaded && currentBulletImage) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle); // 根据移动方向旋转
            const size = this.radius * 3; // 显示尺寸
            ctx.drawImage(currentBulletImage, -size / 2, -size / 2, size, size);
            ctx.restore();
        } else {
            // 如果图片未加载，使用默认绘制
            ctx.fillStyle = '#FF4444';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#FF0000';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }
    
    isOffScreen() {
        return this.x < 0 || this.x > CONFIG.canvasWidth ||
               this.y < 0 || this.y > CONFIG.canvasHeight;
    }
}

// Boss激光类
class BossLaser {
    constructor(x, y, angle, damage) {
        this.startX = x;
        this.startY = y;
        this.angle = angle;
        this.damage = damage;
        this.length = 2000; // 激光长度（足够长以覆盖整个屏幕）
        this.width = 8; // 激光宽度
        this.lifetime = 500; // 激光持续时间（毫秒）
        this.spawnTime = Date.now();
        this.hasHit = false; // 是否已造成伤害
    }
    
    update() {
        // 激光不需要移动，只需要检查是否击中坦克
        if (!this.hasHit) {
            const endX = this.startX + Math.cos(this.angle) * this.length;
            const endY = this.startY + Math.sin(this.angle) * this.length;
            
            // 检查激光是否击中坦克（线段与圆形的碰撞检测）
            const dist = this.distanceToLineSegment(tank.x, tank.y, this.startX, this.startY, endX, endY);
            if (dist < tank.width / 2 + this.width / 2) {
                tank.takeDamage(this.damage);
                this.hasHit = true;
            }
        }
    }
    
    // 计算点到线段的距离
    distanceToLineSegment(px, py, x1, y1, x2, y2) {
        const A = px - x1;
        const B = py - y1;
        const C = x2 - x1;
        const D = y2 - y1;
        
        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;
        
        if (lenSq !== 0) {
            param = dot / lenSq;
        }
        
        let xx, yy;
        
        if (param < 0) {
            xx = x1;
            yy = y1;
        } else if (param > 1) {
            xx = x2;
            yy = y2;
        } else {
            xx = x1 + param * C;
            yy = y1 + param * D;
        }
        
        const dx = px - xx;
        const dy = py - yy;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    draw() {
        const endX = this.startX + Math.cos(this.angle) * this.length;
        const endY = this.startY + Math.sin(this.angle) * this.length;
        
        // 激光渐变效果
        const gradient = ctx.createLinearGradient(this.startX, this.startY, endX, endY);
        gradient.addColorStop(0, 'rgba(255, 0, 0, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 100, 0, 0.6)');
        gradient.addColorStop(1, 'rgba(255, 200, 0, 0.4)');
        
        ctx.save();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.width;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255, 0, 0, 0.8)';
        ctx.beginPath();
        ctx.moveTo(this.startX, this.startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.restore();
    }
    
    isExpired() {
        return Date.now() - this.spawnTime > this.lifetime;
    }
}

// 道具类型
const ItemType = {
    HEAL: { name: '回复血量', color: '#4CAF50', icon: '❤' },
    SPREAD: { name: '子弹扩散', color: '#FFD700', icon: '✨' },
    FREEZE: { name: '冰冻子弹', color: '#00BFFF', icon: '❄' },
    CRIT: { name: '子弹暴击', color: '#FF0000', icon: '⚡' },
};

// 道具类
class Item {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.radius = 15;
        this.lifetime = 5000; // 5秒后消失
        this.spawnTime = Date.now();
        this.bobOffset = 0; // 上下浮动效果
    }
    
    update() {
        // 上下浮动效果
        this.bobOffset = Math.sin(Date.now() / 200) * 3;
    }
    
    draw() {
        const y = this.y + this.bobOffset;
        
        // 根据道具类型选择图片
        let currentItemImage = null;
        let currentItemImageLoaded = false;
        
        if (this.type === ItemType.HEAL && itemImageHealthLoaded) {
            currentItemImage = itemImageHealth;
            currentItemImageLoaded = true;
        } else if (this.type === ItemType.CRIT && itemImageCriticalStrikeLoaded) {
            currentItemImage = itemImageCriticalStrike;
            currentItemImageLoaded = true;
        } else if (this.type === ItemType.FREEZE && itemImageColdBulletLoaded) {
            currentItemImage = itemImageColdBullet;
            currentItemImageLoaded = true;
        } else if (this.type === ItemType.SPREAD && itemImageSpreadLoaded) {
            currentItemImage = itemImageSpread;
            currentItemImageLoaded = true;
        }
        
        // 绘制道具
        if (currentItemImageLoaded && currentItemImage) {
            // 使用图片绘制道具
            const size = this.radius * 2;
            ctx.drawImage(currentItemImage, this.x - size / 2, y - size / 2, size, size);
        } else {
            // 使用默认绘制（图片未加载）
            // 道具外圈
            ctx.fillStyle = this.type.color;
            ctx.beginPath();
            ctx.arc(this.x, y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // 道具边框
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 道具图标（文字）
            ctx.fillStyle = '#fff';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.type.icon, this.x, y);
        }
        
        // 闪烁效果（快消失时）
        const timeLeft = this.lifetime - (Date.now() - this.spawnTime);
        if (timeLeft < 2000) {
            const alpha = (timeLeft % 400) / 400;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = this.type.color;
            ctx.beginPath();
            ctx.arc(this.x, y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }
    
    isExpired() {
        return Date.now() - this.spawnTime > this.lifetime;
    }
}

// 游戏对象
let tank;
let enemies = [];
let bosses = []; // Boss数组
let bullets = []; // 玩家子弹数组
let enemyBullets = []; // 敌人子弹数组
let bossLasers = []; // Boss激光数组
let splitTankMinions = []; // 分裂Boss的小坦克数组
let miniTanks = []; // 玩家的小型坦克数组
let items = []; // 道具数组
let keys = {};

// 虚拟摇杆
let joystickInput = { x: 0, y: 0 };
let joystickActive = false;
let joystickCenter = { x: 0, y: 0 };
let joystickRadius = 80; // 摇杆活动半径

// 准星控制
let crosshair = {
    x: 0,
    y: 0,
    isDragging: false,
    radius: 15, // 准星大小
    distance: 150 // 准星距离坦克的初始距离
};

// 鼠标控制
let mouse = {
    x: 0,
    y: 0,
    isDown: false
};

// 初始化游戏
function initGame() {
    tank = new Tank(CONFIG.canvasWidth / 2, CONFIG.canvasHeight / 2);
    enemies = [];
    bosses = [];
    bullets = [];
    enemyBullets = [];
    bossLasers = [];
    splitTankMinions = [];
    items = [];
    gameState = {
        running: false, // 游戏未运行
        started: false, // 游戏未开始
        paused: false, // 暂停状态
        kills: 0,
        level: 1,
        lastUpgradeKills: 0,
        lastEnemySpawn: Date.now(),
        experience: 0,
        lastUpgradeExp: 0,
        bossKills: 0,
        lastBossSpawnTime: 0,
        armorBossSpawned: false // 记录装甲Boss是否已在第4或第5个位置生成
    };
    
    // 初始化准星位置为坦克前方
    crosshair.x = tank.x + crosshair.distance;
    crosshair.y = tank.y;
    
    updateUI();
    document.getElementById('gameOver').style.display = 'none';
    document.getElementById('startOverlay').style.display = 'flex';
    
    // 初始隐藏暂停按钮
    const pauseButton = document.getElementById('pauseButton');
    if (pauseButton) {
        pauseButton.style.display = 'none';
    }
    
    // 确保BGM停止
    bgm.pause();
    bgm.currentTime = 0;
}

// 开始游戏
function startGame() {
    if (gameState.started) return; // 如果已经开始，不重复开始
    
    gameState.started = true;
    gameState.running = true;
    gameState.paused = false;
    gameState.startTime = Date.now(); // 记录游戏开始时间
    gameState.totalPauseTime = 0; // 重置暂停时间
    
    // 隐藏开始界面
    const startOverlay = document.getElementById('startOverlay');
    if (startOverlay) {
        startOverlay.style.display = 'none';
    }
    
    // 显示游戏UI
    const pauseButton = document.getElementById('pauseButton');
    if (pauseButton) {
        pauseButton.style.display = 'flex';
    }
    
    // 启动BGM
    startBGM();
}

// 生成敌人
function spawnEnemy() {
    // 如果有Boss存在，不生成普通敌人
    if (bosses.length > 0) {
        return;
    }
    
    const now = Date.now();
    if (now - gameState.lastEnemySpawn < CONFIG.enemySpawnRate) {
        return;
    }
    
    gameState.lastEnemySpawn = now;
    
    // 同时生成多个敌人，根据击杀数增加生成数量（越后期生成越多）
    const killsProgress = gameState.kills;
    const additionalSpawn = Math.floor(killsProgress / 100); // 每击杀100个敌人增加1个生成数量
    const spawnCount = CONFIG.enemySpawnCount + Math.floor(gameState.level / 3) + additionalSpawn;
    
    for (let i = 0; i < spawnCount; i++) {
        // 从屏幕四周随机生成
        const side = Math.floor(Math.random() * 4);
        let x, y;
        
        switch (side) {
            case 0: // 上边
                x = Math.random() * CONFIG.canvasWidth;
                y = -CONFIG.enemySpawnDistance;
                break;
            case 1: // 右边
                x = CONFIG.canvasWidth + CONFIG.enemySpawnDistance;
                y = Math.random() * CONFIG.canvasHeight;
                break;
            case 2: // 下边
                x = Math.random() * CONFIG.canvasWidth;
                y = CONFIG.canvasHeight + CONFIG.enemySpawnDistance;
                break;
            case 3: // 左边
                x = -CONFIG.enemySpawnDistance;
                y = Math.random() * CONFIG.canvasHeight;
                break;
        }
        
        // 根据等级决定敌人类型
        let enemyType;
        const rand = Math.random();
        if (gameState.level <= 3) {
            enemyType = EnemyType.BASIC;
        } else if (gameState.level <= 6) {
            enemyType = rand < 0.6 ? EnemyType.BASIC : EnemyType.MEDIUM;
        } else {
            if (rand < 0.4) {
                enemyType = EnemyType.BASIC;
            } else if (rand < 0.7) {
                enemyType = EnemyType.MEDIUM;
            } else {
                enemyType = EnemyType.ADVANCED;
            }
        }
        
        enemies.push(new Enemy(x, y, enemyType));
    }
}

// 检查是否需要生成Boss
function checkBossSpawn() {
    const now = Date.now();
    const bossCooldown = 10000; // Boss冷却时间10秒，防止连续出现
    
    // 只有在玩家等级>=10时才生成Boss，随机生成Boss，只有在没有Boss存在时才生成
    // 并且距离上次生成Boss至少10秒
    if (gameState.level >= 10 && 
        bosses.length === 0 && 
        now - gameState.lastBossSpawnTime >= bossCooldown &&
        Math.random() < CONFIG.bossSpawnChance) {
        spawnBoss();
        gameState.lastBossSpawnTime = now;
        // showUpgradeNotification('警告：Boss出现！');
    }
}

// 生成Boss
function spawnBoss() {
    // 从屏幕边缘随机位置生成
    const side = Math.floor(Math.random() * 4);
    let x, y;
    
    switch (side) {
        case 0: // 上边
            x = Math.random() * CONFIG.canvasWidth;
            y = -CONFIG.enemySpawnDistance;
            break;
        case 1: // 右边
            x = CONFIG.canvasWidth + CONFIG.enemySpawnDistance;
            y = Math.random() * CONFIG.canvasHeight;
            break;
        case 2: // 下边
            x = Math.random() * CONFIG.canvasWidth;
            y = CONFIG.canvasHeight + CONFIG.enemySpawnDistance;
            break;
        case 3: // 左边
            x = -CONFIG.enemySpawnDistance;
            y = Math.random() * CONFIG.canvasHeight;
            break;
    }
    
    // 装甲Boss在第4或第5个出现
    // 前3个：LIFESTEAL, SPLIT, CHARGE
    // 第4-5个：ARMOR（随机选择第4或第5个）
    // 之后循环：BARRAGE, LIFESTEAL, SPLIT, CHARGE, BARRAGE...
    let bossType;
    if (gameState.bossKills < 3) {
        // 前3个Boss
        const firstThreeTypes = [BossType.LIFESTEAL, BossType.SPLIT, BossType.CHARGE];
        bossType = firstThreeTypes[gameState.bossKills];
    } else if (gameState.bossKills === 3) {
        // 第4个Boss：50%概率是ARMOR，50%概率是BARRAGE
        if (Math.random() < 0.5) {
            bossType = BossType.ARMOR;
            gameState.armorBossSpawned = true;
        } else {
            bossType = BossType.BARRAGE;
        }
    } else if (gameState.bossKills === 4) {
        // 第5个Boss：如果第4个不是ARMOR，则第5个是ARMOR；否则是BARRAGE
        if (!gameState.armorBossSpawned) {
            bossType = BossType.ARMOR;
            gameState.armorBossSpawned = true;
        } else {
            bossType = BossType.BARRAGE;
        }
    } else {
        // 第6个及之后：循环生成（排除ARMOR，因为ARMOR只在第4或第5个出现）
        const laterTypes = [BossType.LIFESTEAL, BossType.SPLIT, BossType.CHARGE, BossType.BARRAGE];
        const laterIndex = (gameState.bossKills - 5) % laterTypes.length;
        bossType = laterTypes[laterIndex];
    }
    
    bosses.push(new Boss(x, y, bossType));
}

// 升级系统
function checkUpgrade() {
    const experienceSinceLastUpgrade = gameState.experience - gameState.lastUpgradeExp;
    const requiredExp = CONFIG.upgradeKills;
    
    if (experienceSinceLastUpgrade >= requiredExp) {
        gameState.level++;
        tank.upgradeLevel++;
        gameState.lastUpgradeExp = gameState.experience;
        gameState.lastUpgradeKills = gameState.kills;
        
        // 每次升级提升20生命值
        tank.maxHealth += 20;
        tank.heal(20); // 使用heal方法触发治疗效果
        
        // 每次升级坦克都会变大（根据升级等级），但有上限防止看不到敌人
        const maxSizeMultiplier = 2.0; // 最大2倍大小
        const sizeMultiplier = Math.min(maxSizeMultiplier, 1 + (tank.upgradeLevel * 0.15)); // 每次升级增加15%大小，但不超过2倍
        tank.width = tank.baseWidth * sizeMultiplier;
        tank.height = tank.baseHeight * sizeMultiplier;
        
        // 根据sizeMultiplier降低移动速度：越大越慢（速度与大小的倒数成正比，但下降更平缓）
        // 速度 = 基础速度 * (1 / sizeMultiplier^0.5)，这样2倍大小时速度约为71%
        const speedMultiplier = 1 / Math.sqrt(sizeMultiplier);
        tank.baseSpeed = 2.5 * speedMultiplier;
        tank.speed = tank.baseSpeed; // 更新当前速度
        
        // 子弹大小随坦克变大而变大，但增长幅度较小（只增长坦克增长的30%）
        const baseBulletSize = CONFIG.bulletSize.initial;
        const bulletSizeMultiplier = 1 + (tank.upgradeLevel * 0.15 * 0.3); // 子弹大小增长是坦克增长的30%
        tank.bulletSize = baseBulletSize * bulletSizeMultiplier; // 子弹大小随坦克大小变化，但增长较慢
        
        // 根据升级等级应用不同的升级效果
        switch (tank.upgradeLevel) {
            case 1: // 第一次升级：子弹变大
                // showUpgradeNotification('坦克变大！子弹变大！');
                break;
            case 2: // 第二次升级：子弹变大且扩散
                tank.bulletCount = 3;
                tank.bulletSpread = Math.PI / 6; // 30度扩散
                // showUpgradeNotification('坦克变大！子弹变大且扩散！');
                break;
            case 3: // 第三次升级：全方位发射导弹
                tank.fullCircleShoot = true;
                // showUpgradeNotification('坦克变大！全方位导弹！');
                break;
            default: // 后续升级：继续增强
                tank.damage += 1;
                tank.baseFireRate = Math.max(200, tank.baseFireRate - 50); // 限制最小射速为200ms，修改基础射速
                tank.fireRate = tank.baseFireRate; // 更新当前射速（会根据移动状态再调整）
                // showUpgradeNotification('坦克变大！伤害 +1，射速提升！');
                break;
        }
        
        updateUI();
    }
}

// 显示升级通知
function showUpgradeNotification(text) {
    const notification = document.getElementById('upgradeNotification');
    notification.textContent = text;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 2000);
}

// 碰撞检测
function checkCollisions() {
    // 子弹与敌人碰撞
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        
        for (let j = enemies.length - 1; j >= 0; j--) {
            const enemy = enemies[j];
            const dx = bullet.x - enemy.x;
            const dy = bullet.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < bullet.radius + enemy.size / 2) {
                // 击中敌人
                const killed = enemy.takeDamage(bullet.damage);
                
                // 冰冻效果
                if (bullet.isFreeze) {
                    enemy.isFrozen = true;
                    enemy.freezeTime = 3000; // 冰冻3秒
                    enemy.speed = 0;
                }
                
                // 穿透效果
                if (bullet.hasPenetrate && bullet.penetrateCount < bullet.maxPenetrateCount) {
                    bullet.penetrateCount++;
                    // 不删除子弹，继续穿透
                } else {
                    bullets.splice(i, 1);
                }
                
                if (killed) {
                    gameState.kills += enemy.score;
                    gameState.experience += enemy.score;
                    
                    // 随机掉落道具（30%概率），但不掉落冰冻子弹
                    if (Math.random() < 0.3) {
                        const itemTypes = [ItemType.HEAL, ItemType.SPREAD, ItemType.CRIT];
                        const randomType = itemTypes[Math.floor(Math.random() * itemTypes.length)];
                        items.push(new Item(enemy.x, enemy.y, randomType));
                    }
                    
                    enemies.splice(j, 1);
                    checkUpgrade();
                    checkBossSpawn(); // 检查是否需要生成Boss
                    checkWin();
                    updateUI();
                }
                break;
            }
        }
        
        // 子弹与Boss碰撞
        for (let j = bosses.length - 1; j >= 0; j--) {
            const boss = bosses[j];
            const dx = bullet.x - boss.x;
            const dy = bullet.y - boss.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < bullet.radius + boss.size / 2) {
                // 击中Boss，传递子弹角度用于正面减伤计算
                const bulletAngle = Math.atan2(dy, dx);
                const killed = boss.takeDamage(bullet.damage, bulletAngle);
                
                // 穿透效果
                if (bullet.hasPenetrate && bullet.penetrateCount < bullet.maxPenetrateCount) {
                    bullet.penetrateCount++;
                    // 不删除子弹，继续穿透
                } else {
                    bullets.splice(i, 1);
                }
                
                if (killed) {
                    gameState.kills += boss.score;
                    gameState.experience += boss.score * 5; // Boss给更多经验
                    gameState.bossKills++;
                    
                    // Boss根据类型掉落不同道具
                    if (boss.type === BossType.ARMOR) {
                        // 装甲坦克Boss固定掉落冰冻子弹
                        items.push(new Item(boss.x, boss.y, ItemType.FREEZE));
                    } else if (boss.type === BossType.SPLIT) {
                        // 分裂坦克Boss掉落小型坦克道具（使用特殊道具类型）
                        applyItemEffect({ name: '小型坦克', type: 'MINI_TANK' });
                    } else if (boss.type === BossType.LIFESTEAL) {
                        // 吸血坦克Boss掉落反弹道具
                        applyItemEffect({ name: '子弹反弹', type: 'BOUNCE' });
                    } else if (boss.type === BossType.BARRAGE) {
                        // 弹幕Boss掉落穿透道具
                        applyItemEffect({ name: '子弹穿透', type: 'PENETRATE' });
                    } else if (boss.type === BossType.CHARGE) {
                        // 重装坦克Boss掉落低生命值加速道具
                        applyItemEffect({ name: '低生命值加速', type: 'LOW_HEALTH_BOOST' });
                    }
                    
                    bosses.splice(j, 1);
                    // showUpgradeNotification('Boss被击败！');
                    checkUpgrade();
                    checkWin();
                    updateUI();
                }
                break;
            }
        }
    }
    
    // 移除屏幕外的子弹
    bullets = bullets.filter(bullet => !bullet.isOffScreen());
    
    // 敌人子弹与玩家碰撞检测
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const enemyBullet = enemyBullets[i];
        const dx = enemyBullet.x - tank.x;
        const dy = enemyBullet.y - tank.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < enemyBullet.radius + tank.width / 2) {
            // 击中玩家
            tank.takeDamage(enemyBullet.damage);
            enemyBullets.splice(i, 1);
        }
    }
    
    // 移除屏幕外的敌人子弹
    enemyBullets = enemyBullets.filter(bullet => !bullet.isOffScreen());
    
    // 子弹与分裂Boss小坦克碰撞
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        
        for (let j = splitTankMinions.length - 1; j >= 0; j--) {
            const minion = splitTankMinions[j];
            const dx = bullet.x - minion.x;
            const dy = bullet.y - minion.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < bullet.radius + minion.size / 2) {
                // 击中小坦克
                const killed = minion.takeDamage(bullet.damage);
                bullets.splice(i, 1);
                
                if (killed) {
                    splitTankMinions.splice(j, 1);
                }
                break;
            }
        }
    }
    
    // 分裂Boss小坦克与玩家碰撞
    for (let i = splitTankMinions.length - 1; i >= 0; i--) {
        const minion = splitTankMinions[i];
        const dx = minion.x - tank.x;
        const dy = minion.y - tank.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < minion.size / 2 + tank.width / 2) {
            // 小坦克碰撞伤害
            if (!minion.lastDamageTime) {
                minion.lastDamageTime = Date.now();
            }
            const now = Date.now();
            if (now - minion.lastDamageTime >= 1000) {
                tank.takeDamage(15); // 小坦克造成15点伤害
                minion.lastDamageTime = now;
            }
        } else {
            minion.lastDamageTime = null;
        }
    }
    
    // 道具与坦克碰撞检测
    for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        const dx = item.x - tank.x;
        const dy = item.y - tank.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < item.radius + tank.width / 2) {
            // 拾取道具
            applyItemEffect(item.type);
            items.splice(i, 1);
            // showUpgradeNotification(item.type.name);
        }
    }
    
    // 移除过期的道具
    items = items.filter(item => !item.isExpired());
}

// 掉落道具
function dropItem(x, y) {
    const itemTypes = Object.values(ItemType);
    const randomType = itemTypes[Math.floor(Math.random() * itemTypes.length)];
    items.push(new Item(x, y, randomType));
}

// 创建小型坦克
function createMiniTank() {
    // 在主角坦克旁边创建小型坦克
    const offsetX = (Math.random() - 0.5) * 80;
    const offsetY = (Math.random() - 0.5) * 80;
    miniTanks.push(new MiniTank(tank.x + offsetX, tank.y + offsetY));
}

// 应用道具效果
function applyItemEffect(itemType) {
    if (typeof itemType === 'object' && itemType.type) {
        // 处理特殊道具类型（来自Boss掉落）
        switch (itemType.type) {
            case 'MINI_TANK':
                // 在主角坦克旁增加一辆相同的小型坦克
                createMiniTank();
                break;
            case 'BOUNCE':
                // 子弹反弹效果，持续45秒
                tank.hasBounce = true;
                tank.bounceStack = Math.min(3, tank.bounceStack + 1); // 最多叠加3次
                tank.bounceDuration = 45000; // 持续45秒
                break;
            case 'PENETRATE':
                // 子弹穿透效果，可以叠加
                tank.hasPenetrate = true;
                tank.penetrateStack = Math.min(3, tank.penetrateStack + 1); // 最多叠加3次
                break;
            case 'LOW_HEALTH_BOOST':
                // 低生命值加速效果，可以叠加
                tank.hasLowHealthBoost = true;
                tank.lowHealthBoostStack = Math.min(3, tank.lowHealthBoostStack + 1); // 最多叠加3次
                break;
        }
        return;
    }
    
    switch (itemType) {
        case ItemType.HEAL:
            tank.heal(30); // 回复30血量，使用heal方法触发治疗效果
            updateUI();
            break;
        case ItemType.SPREAD:
            tank.hasSpread = true;
            // 叠加效果，最多2次
            tank.spreadStack = Math.min(2, tank.spreadStack + 1);
            tank.spreadDuration = 10000; // 持续10秒
            break;
        case ItemType.FREEZE:
            tank.hasFreeze = true;
            tank.lastFreezeShootTime = Date.now(); // 初始化冰冻子弹射击时间
            break;
        case ItemType.CRIT:
            tank.hasCrit = true;
            // 如果已经有暴击效果，叠加（最多2次叠加，即4倍伤害）
            if (tank.critDuration > 0) {
                tank.critStack = Math.min(2, tank.critStack + 1); // 最多叠加2次
            } else {
                tank.critStack = 1; // 首次拾取，叠加1次
            }
            tank.critDuration = 5000; // 持续5秒（重置持续时间）
            break;
    }
}

// 检查胜利条件
function checkWin() {
    if (gameState.kills >= CONFIG.targetKills) {
        gameState.running = false;
        showGameOver(true);
    }
}

// 显示游戏结束
function showGameOver(won) {
    // 暂停背景音乐
    bgm.pause();
    
    const gameOverDiv = document.getElementById('gameOver');
    const gameOverText = document.getElementById('gameOverText');
    
    if (won) {
        gameOverText.textContent = `恭喜通关！`;
    } else {
        gameOverText.textContent = `游戏失败！`;
    }
    
    gameOverDiv.style.display = 'block';
}

// 更新UI
function updateUI() {
    document.getElementById('kills').textContent = gameState.kills;
    const killsDisplayValue = document.getElementById('killsDisplayValue');
    if (killsDisplayValue) {
        killsDisplayValue.textContent = gameState.kills;
    }
    const targetKillsEl = document.getElementById('targetKills');
    if (targetKillsEl) {
        targetKillsEl.textContent = 'Boss: ' + gameState.bossKills + ' / ' + CONFIG.targetBossKills;
    }
    document.getElementById('level').textContent = gameState.level;
    
    // 更新经验条
    const experienceSinceLastUpgrade = gameState.experience - gameState.lastUpgradeExp;
    const requiredExp = CONFIG.upgradeKills;
    const expPercent = Math.min(100, (experienceSinceLastUpgrade / requiredExp) * 100);
    
    const expBar = document.getElementById('expBarFill');
    if (expBar) {
        expBar.style.width = expPercent + '%';
    }
    
    const expText = document.getElementById('expText');
    if (expText) {
        expText.textContent = `${Math.floor(experienceSinceLastUpgrade)} / ${requiredExp}`;
    }
}

// 准星和鼠标事件
function getCanvasMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

// 检查是否点击在准星上
function isPointOnCrosshair(x, y) {
    const dx = x - crosshair.x;
    const dy = y - crosshair.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < crosshair.radius * 2;
}

canvas.addEventListener('mousedown', (e) => {
    const pos = getCanvasMousePos(e);
    mouse.x = pos.x;
    mouse.y = pos.y;
    mouse.isDown = true;
    
    // 检查是否点击在准星上
    if (isPointOnCrosshair(pos.x, pos.y)) {
        crosshair.isDragging = true;
    }
});

canvas.addEventListener('mousemove', (e) => {
    const pos = getCanvasMousePos(e);
    mouse.x = pos.x;
    mouse.y = pos.y;
    
    // 拖动准星
    if (crosshair.isDragging && mouse.isDown) {
        crosshair.x = pos.x;
        crosshair.y = pos.y;
    }
});

canvas.addEventListener('mouseup', (e) => {
    mouse.isDown = false;
    crosshair.isDragging = false;
});

canvas.addEventListener('mouseleave', (e) => {
    mouse.isDown = false;
    crosshair.isDragging = false;
});

// 触摸事件支持
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const pos = getCanvasMousePos({ clientX: touch.clientX, clientY: touch.clientY });
    mouse.x = pos.x;
    mouse.y = pos.y;
    mouse.isDown = true;
    
    if (isPointOnCrosshair(pos.x, pos.y)) {
        crosshair.isDragging = true;
    }
});

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const pos = getCanvasMousePos({ clientX: touch.clientX, clientY: touch.clientY });
    mouse.x = pos.x;
    mouse.y = pos.y;
    
    if (crosshair.isDragging && mouse.isDown) {
        crosshair.x = pos.x;
        crosshair.y = pos.y;
    }
});

canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    mouse.isDown = false;
    crosshair.isDragging = false;
});

// 跟踪鼠标位置（用于准星跟随）
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    
    // 如果不在拖动准星，让准星跟随鼠标
    if (!crosshair.isDragging) {
        crosshair.x = mouse.x;
        crosshair.y = mouse.y;
    }
});

// 键盘事件
document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
    keys[e.key] = false;
});

// 游戏主循环
function gameLoop() {
    // 绘制背景（始终绘制，即使游戏未开始）
    if (bgImageLoaded) {
        // 绘制背景图片，缩放以适应画布
        ctx.drawImage(bgImage, 0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
    } else {
        // 如果图片未加载，使用默认背景色
        ctx.fillStyle = '#0a0a14';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
    }
    
    // 如果游戏未开始或未运行，只绘制背景
    if (!gameState.started || !gameState.running) {
        requestAnimationFrame(gameLoop);
        return;
    }
    
    // 如果暂停，只绘制不更新
    if (!gameState.paused && gameState.started) {
        // 生成敌人
        spawnEnemy();
        
        // 检查是否需要生成Boss
        checkBossSpawn();
        
        // 更新坦克
        tank.update();
        
        // 更新敌人
        for (let enemy of enemies) {
            enemy.update();
        }
        
        // 更新Boss
        for (let boss of bosses) {
            boss.update();
        }
        
        // 更新分裂Boss小坦克
        for (let i = splitTankMinions.length - 1; i >= 0; i--) {
            const minion = splitTankMinions[i];
            if (!minion.update()) {
                splitTankMinions.splice(i, 1);
            }
        }
        
        // 更新小型坦克
        for (let miniTank of miniTanks) {
            miniTank.update();
        }
        
        // 更新Boss激光
        for (let i = bossLasers.length - 1; i >= 0; i--) {
            const laser = bossLasers[i];
            laser.update();
            if (laser.isExpired()) {
                bossLasers.splice(i, 1);
            }
        }
        
        // 更新子弹
        for (let bullet of bullets) {
            bullet.update();
        }
        
        // 更新敌人子弹
        for (let enemyBullet of enemyBullets) {
            enemyBullet.update();
        }
        
        // 更新道具
        for (let item of items) {
            item.update();
        }
        
        // 碰撞检测
        checkCollisions();
        
        // 更新UI（包括血条）
        updateUI();
    }
    
    // 绘制
    tank.draw();
    for (let enemy of enemies) {
        enemy.draw();
    }
    for (let boss of bosses) {
        boss.draw();
    }
    
    // 绘制分裂Boss小坦克
    for (let minion of splitTankMinions) {
        minion.draw();
    }
    
    // 绘制小型坦克
    for (let miniTank of miniTanks) {
        miniTank.draw();
    }
    
    // 绘制Boss血条（在画面正上方中间，如果有Boss存在，像素风格）
    if (bosses.length > 0) {
        const boss = bosses[0]; // 只显示第一个Boss的血条
        const currentHp = Math.ceil(boss.displayHealth);
        const maxHp = boss.maxHealth;
        // 计算实际血条宽度（使用drawBossPixelHealthBar函数中的参数）
        // 装甲坦克使用3.75，使1500血量显示400像素（与其他boss一致）
        let pixelsPerHp = 10; // 默认每10点生命值1个像素（血条更大）
        if (boss.type === BossType.ARMOR) {
            pixelsPerHp = 3.75; // 装甲坦克：1500血量显示400像素
        }
        const displayMaxHp = Math.ceil(maxHp / pixelsPerHp);
        const pixelWidth = 0.8; // 与drawBossPixelHealthBar函数中的参数一致
        const pixelHeight = 8; // 与drawBossPixelHealthBar函数中的参数一致
        const gap = 0.15;
        const padding = 0.3;
        const barWidth = displayMaxHp * pixelWidth + (displayMaxHp - 1) * gap + padding * 2;
        const barX = CONFIG.canvasWidth / 2 - barWidth / 2;
        const barY = 20;
        drawBossPixelHealthBar(ctx, barX, barY, currentHp, maxHp, boss.isHit, pixelsPerHp);
        
        // 在血条下方显示Boss名字
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 20px Arial'; // 字体增大
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(boss.name, CONFIG.canvasWidth / 2, barY + pixelHeight + padding * 2 + 8);
    }
    
    // 绘制Boss激光
    for (let laser of bossLasers) {
        laser.draw();
    }
    
    for (let bullet of bullets) {
        bullet.draw();
    }
    
    // 绘制敌人子弹
    for (let enemyBullet of enemyBullets) {
        enemyBullet.draw();
    }
    
    // 绘制道具
    for (let item of items) {
        item.draw();
    }
    
    // 绘制准星
    drawCrosshair();
    
    // 绘制左上角UI（暂停键下方）
    if (gameState.started && gameState.running) {
        ctx.save();
        ctx.font = '18px Arial'; // 增大字体（从16px增加到18px）
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        
        const uiX = 10; // 距离左边缘10px
        const uiY1 = 70; // 第一行，暂停按钮下方（10 + 50 + 10），上移两行（从142减少到70）
        
        // 固定显示长度（像素数），确保血条和经验值条长度相同
        const fixedDisplayPixels = 30;
        const scale = 1.8;
        const pixelSize = 0.8 * scale;
        const gap = 0.15 * scale;
        const padding = 0.3 * scale;
        const barHeight = pixelSize + padding * 2; // 条的高度
        const fontSize = 18; // 字体大小
        const textCenterY = uiY1 + fontSize / 2; // 文本中心Y坐标
        const barCenterY = textCenterY; // 条的中心Y坐标（与文本中心对齐）
        const barY = barCenterY - barHeight / 2; // 条的顶部Y坐标
        
        // 第一行：HP文本（红色，不显示数字，只显示"HP:"）
        ctx.fillStyle = '#ff0000'; // 红色
        ctx.fillText('HP:', uiX, uiY1);
        
        // 第一行：HP血条（像素块形式，在HP文本右侧，与HP文本垂直居中对齐，使用红色）
        const hpTextWidth = ctx.measureText('HP:').width;
        const hpBarX = uiX + hpTextWidth + 5; // HP文本右侧5px间距
        const currentHp = Math.ceil(tank.displayHealth);
        const maxHp = tank.maxHealth;
        // 使用固定显示像素数，确保血条长度固定
        const pixelsPerHp = Math.max(1, Math.ceil(maxHp / fixedDisplayPixels));
        // 使用更大的血条（通过scale参数）和红色，与文本垂直居中对齐
        drawPixelHealthBarScaled(ctx, hpBarX, barY, currentHp, maxHp, false, tank.isHit, tank.isHeal, pixelsPerHp, scale, '#ff0000');
        
        // 第二行：等级和经验值
        const uiY2 = uiY1 + 26; // 第一行下方（从24增加到26以适应更大的字体）
        ctx.fillStyle = '#fff'; // 白色
        ctx.fillText('Lv:', uiX, uiY2);
        // 显示等级数
        const levelLabelWidth = ctx.measureText('Lv:').width;
        ctx.fillText(gameState.level.toString(), uiX + levelLabelWidth + 3, uiY2);
        
        // 第二行：经验值条（像素块形式，在等级文本右侧，与等级文本垂直居中对齐，长度为血条的一半）
        const levelTextWidth = ctx.measureText('Lv: ' + gameState.level.toString()).width;
        const expBarX = uiX + levelTextWidth + 5; // 等级文本右侧5px间距
        const textCenterY2 = uiY2 + fontSize / 2; // 等级文本中心Y坐标
        const barCenterY2 = textCenterY2; // 条的中心Y坐标（与文本中心对齐）
        const expBarY = barCenterY2 - barHeight / 2; // 条的顶部Y坐标
        const experienceSinceLastUpgrade = gameState.experience - gameState.lastUpgradeExp;
        const requiredExp = CONFIG.upgradeKills;
        const currentExp = Math.min(experienceSinceLastUpgrade, requiredExp);
        // 经验值条长度为血条的一半
        const expDisplayPixels = Math.floor(fixedDisplayPixels / 2);
        // 将经验值映射到固定显示像素数（血条的一半）
        // 经验值范围是 0-requiredExp，需要映射到 0-expDisplayPixels
        const displayCurrentExp = Math.ceil((currentExp / requiredExp) * expDisplayPixels);
        // 使用更大的经验条（通过scale参数），与文本垂直居中对齐
        drawPixelExpBarScaled(ctx, expBarX, expBarY, displayCurrentExp, expDisplayPixels, scale);
        
        ctx.restore();
    }
    
    // 绘制左下角UI（游戏时长和击杀数）
    if (gameState.started && gameState.running) {
        ctx.save();
        ctx.font = '14px Arial';
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        
        // 计算游戏时长（排除暂停时间）
        let gameTime = 0;
        if (gameState.startTime) {
            const currentPauseTime = gameState.paused && gameState.pauseStartTime ? 
                (gameState.totalPauseTime + (Date.now() - gameState.pauseStartTime)) : 
                gameState.totalPauseTime;
            gameTime = Date.now() - gameState.startTime - currentPauseTime;
        }
        const seconds = Math.floor(gameTime / 1000);
        const minutes = Math.floor(seconds / 60);
        const displaySeconds = seconds % 60;
        const timeText = `时间: ${minutes}:${String(displaySeconds).padStart(2, '0')}`;
        const killsText = `击杀: ${gameState.kills}`;
        
        const bottomY = CONFIG.canvasHeight - 10;
        // 游戏时间显示为红色
        ctx.fillStyle = '#ff0000';
        ctx.fillText(timeText, 10, bottomY - 20);
        // 击杀数保持白色
        ctx.fillStyle = '#fff';
        ctx.fillText(killsText, 10, bottomY);
        
        ctx.restore();
    }
    
    requestAnimationFrame(gameLoop);
}

// 绘制准星
function drawCrosshair() {
    ctx.save();
    
    // 准星外圈
    ctx.strokeStyle = crosshair.isDragging ? '#FFD700' : '#4CAF50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(crosshair.x, crosshair.y, crosshair.radius, 0, Math.PI * 2);
    ctx.stroke();
    
    // 准星内圈
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(crosshair.x, crosshair.y, crosshair.radius * 0.6, 0, Math.PI * 2);
    ctx.stroke();
    
    // 准星十字线
    ctx.strokeStyle = crosshair.isDragging ? '#FFD700' : '#4CAF50';
    ctx.lineWidth = 2;
    const lineLength = crosshair.radius * 0.8;
    
    // 水平线
    ctx.beginPath();
    ctx.moveTo(crosshair.x - lineLength, crosshair.y);
    ctx.lineTo(crosshair.x + lineLength, crosshair.y);
    ctx.stroke();
    
    // 垂直线
    ctx.beginPath();
    ctx.moveTo(crosshair.x, crosshair.y - lineLength);
    ctx.lineTo(crosshair.x, crosshair.y + lineLength);
    ctx.stroke();
    
    // 连接坦克和准星的线
    ctx.strokeStyle = 'rgba(76, 175, 80, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(tank.x, tank.y);
    ctx.lineTo(crosshair.x, crosshair.y);
    ctx.stroke();
    ctx.setLineDash([]);
    
    ctx.restore();
}

// 虚拟摇杆事件处理
const joystickArea = document.getElementById('joystickArea');
const joystickHandle = document.getElementById('joystickHandle');

function updateJoystickPosition(clientX, clientY) {
    if (!joystickArea || !joystickHandle) return;
    
    const rect = joystickArea.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > joystickRadius) {
        const angle = Math.atan2(dy, dx);
        joystickInput.x = Math.cos(angle);
        joystickInput.y = Math.sin(angle);
    } else {
        joystickInput.x = dx / joystickRadius;
        joystickInput.y = dy / joystickRadius;
    }
    
    // 更新摇杆手柄位置
    const handleX = Math.max(-joystickRadius, Math.min(joystickRadius, dx));
    const handleY = Math.max(-joystickRadius, Math.min(joystickRadius, dy));
    joystickHandle.style.transform = `translate(calc(-50% + ${handleX}px), calc(-50% + ${handleY}px))`;
}

function resetJoystick() {
    joystickInput.x = 0;
    joystickInput.y = 0;
    joystickActive = false;
    if (joystickHandle) {
        joystickHandle.style.transform = 'translate(-50%, -50%)';
    }
}

// 鼠标事件
if (joystickArea) {
    joystickArea.addEventListener('mousedown', (e) => {
        joystickActive = true;
        updateJoystickPosition(e.clientX, e.clientY);
    });
}

document.addEventListener('mousemove', (e) => {
    if (joystickActive) {
        updateJoystickPosition(e.clientX, e.clientY);
    }
});

document.addEventListener('mouseup', () => {
    if (joystickActive) {
        resetJoystick();
    }
});

// 触摸事件
if (joystickArea) {
    joystickArea.addEventListener('touchstart', (e) => {
        e.preventDefault();
        joystickActive = true;
        const touch = e.touches[0];
        updateJoystickPosition(touch.clientX, touch.clientY);
    });
}

document.addEventListener('touchmove', (e) => {
    if (joystickActive) {
        e.preventDefault();
        const touch = e.touches[0];
        updateJoystickPosition(touch.clientX, touch.clientY);
    }
});

document.addEventListener('touchend', () => {
    if (joystickActive) {
        resetJoystick();
    }
});

// 暂停/恢复游戏
function togglePause() {
    if (!gameState.started) return; // 如果游戏未开始，不能暂停
    
    gameState.paused = !gameState.paused;
    const pauseButton = document.getElementById('pauseButton');
    const pauseOverlay = document.getElementById('pauseOverlay');
    
    if (gameState.paused) {
        // 暂停时停止BGM
        bgm.pause();
        gameState.pauseStartTime = Date.now(); // 记录暂停开始时间
        pauseButton.textContent = '▶';
        pauseButton.title = '继续游戏';
        if (pauseOverlay) {
            pauseOverlay.style.display = 'flex';
        }
    } else {
        // 恢复时重新播放BGM
        if (gameState.pauseStartTime) {
            gameState.totalPauseTime += Date.now() - gameState.pauseStartTime; // 累加暂停时间
            gameState.pauseStartTime = 0;
        }
        startBGM();
        pauseButton.textContent = '⏸';
        pauseButton.title = '暂停游戏';
        if (pauseOverlay) {
            pauseOverlay.style.display = 'none';
        }
    }
}

// 恢复游戏（通过恢复按钮）
function resumeGame() {
    if (!gameState.started) return;
    gameState.paused = false;
    
    // 累加暂停时间
    if (gameState.pauseStartTime) {
        gameState.totalPauseTime += Date.now() - gameState.pauseStartTime;
        gameState.pauseStartTime = 0;
    }
    
    const pauseButton = document.getElementById('pauseButton');
    const pauseOverlay = document.getElementById('pauseOverlay');
    
    // 恢复时重新播放BGM
    startBGM();
    
    if (pauseButton) {
        pauseButton.textContent = '⏸';
        pauseButton.title = '暂停游戏';
    }
    if (pauseOverlay) {
        pauseOverlay.style.display = 'none';
    }
}

// 初始化游戏（不自动开始）
initGame();
gameLoop();

// 绑定开始游戏按钮
// 开始游戏按钮
const startButton = document.getElementById('startButton');
if (startButton) {
    startButton.addEventListener('click', startGame);
}

// 绑定暂停按钮
const pauseButton = document.getElementById('pauseButton');
if (pauseButton) {
    pauseButton.addEventListener('click', togglePause);
}

// 绑定恢复游戏按钮
const resumeButton = document.getElementById('resumeButton');
if (resumeButton) {
    resumeButton.addEventListener('click', resumeGame);
}

