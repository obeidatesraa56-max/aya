
document.addEventListener('DOMContentLoaded', function() {
    
    initSlider();
    
    initFontControls();
    
    initFaq();
    
    console.log('موقع لوفينق هومز جاهز! 🐾');
});


// سلايدر الصور (يتغير كل 3 ثواني)

function initSlider() {
    const heroSection = document.querySelector('.hero');
    
    if (!heroSection) return;
    
   
        
    let currentIndex = 0;
    
    // تعيين أول صورة
    heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${sliderImages[0]}')`;
    heroSection.style.transition = 'background-image 1s ease-in-out';
    heroSection.style.backgroundSize = 'cover';
    heroSection.style.backgroundPosition = 'center';
    
    // تغيير الصورة كل 3 ثواني
    setInterval(function() {
        currentIndex++;
        if (currentIndex >= sliderImages.length) {
            currentIndex = 0;
        }
        
        heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${sliderImages[currentIndex]}')`;
    }, 3000);
}

// =========================================
// خاصية تكبير وتصغير الخط (لكل الصفحات)
// =========================================
function initFontControls() {
    // إنشاء أزرار التحكم بالخط
    createFontControlButtons();
    
    // تحميل حجم الخط المحفوظ (إذا كان موجود)
    loadFontSize();
}

function createFontControlButtons() {
    // نبحث إذا كانت الأزرار موجودة مسبقاً
    if (document.querySelector('.font-controls')) return;
    
    // إنشاء حاوية الأزرار
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'font-controls';
    controlsDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background-color: #5a3e2b;
        padding: 10px;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        display: flex;
        gap: 10px;
        border: 2px solid #ffd966;
        direction: ltr;
    `;
    
    // زر تكبير الخط
    const increaseBtn = document.createElement('button');
    increaseBtn.innerHTML = '➕';
    increaseBtn.title = 'تكبير الخط';
    increaseBtn.style.cssText = `
        background-color: #ffd966;
        color: #2b1b12;
        border: none;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.3rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        border: 2px solid #b78c6a;
    `;
    
    // زر تصغير الخط
    const decreaseBtn = document.createElement('button');
    decreaseBtn.innerHTML = '➖';
    decreaseBtn.title = 'تصغير الخط';
    decreaseBtn.style.cssText = `
        background-color: #ffd966;
        color: #2b1b12;
        border: none;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.3rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        border: 2px solid #b78c6a;
    `;
    
    // زر إعادة تعيين الخط
    const resetBtn = document.createElement('button');
    resetBtn.innerHTML = '🔄';
    resetBtn.title = 'إعادة الخط الطبيعي';
    resetBtn.style.cssText = `
        background-color: #ffd966;
        color: #2b1b12;
        border: none;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.3rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        border: 2px solid #b78c6a;
    `;
    
    // إضافة مؤشر حجم الخط الحالي
    const sizeIndicator = document.createElement('span');
    sizeIndicator.id = 'font-size-indicator';
    sizeIndicator.style.cssText = `
        background-color: #b78c6a;
        color: white;
        padding: 5px 15px;
        border-radius: 30px;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 60px;
        border: 2px solid #ffd966;
    `;
    sizeIndicator.textContent = '100%';
    
    // تأثيرات hover للأزرار
    [increaseBtn, decreaseBtn, resetBtn].forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#b78c6a';
            this.style.color = 'white';
            this.style.transform = 'scale(1.1)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#ffd966';
            this.style.color = '#2b1b12';
            this.style.transform = 'scale(1)';
        });
    });
    
    // إضافة الأحداث للأزرار
    increaseBtn.addEventListener('click', function() {
        changeFontSize('increase');
    });
    
    decreaseBtn.addEventListener('click', function() {
        changeFontSize('decrease');
    });
    
    resetBtn.addEventListener('click', function() {
        resetFontSize();
    });
    
    // تجميع العناصر
    controlsDiv.appendChild(increaseBtn);
    controlsDiv.appendChild(decreaseBtn);
    controlsDiv.appendChild(resetBtn);
    controlsDiv.appendChild(sizeIndicator);
    
    // إضافة الحاوية للصفحة
    document.body.appendChild(controlsDiv);
}

// =========================================
// دوال تغيير حجم الخط
// =========================================
function changeFontSize(action) {
    const htmlElement = document.documentElement;
    let currentSize = parseFloat(getComputedStyle(htmlElement).fontSize);
    let newSize;
    
    if (action === 'increase') {
        newSize = currentSize + 2;
        if (newSize > 30) newSize = 30; // حد أقصى
    } else {
        newSize = currentSize - 2;
        if (newSize < 10) newSize = 10; // حد أدنى
    }
    
    htmlElement.style.fontSize = newSize + 'px';
    
    // تحديث المؤشر
    const indicator = document.getElementById('font-size-indicator');
    if (indicator) {
        const percentage = Math.round((newSize / 16) * 100);
        indicator.textContent = percentage + '%';
    }
    
    // حفظ الحجم في localStorage
    localStorage.setItem('lovingHomesFontSize', newSize);
}

function resetFontSize() {
    const htmlElement = document.documentElement;
    htmlElement.style.fontSize = '16px'; // الحجم الطبيعي
    
    // تحديث المؤشر
    const indicator = document.getElementById('font-size-indicator');
    if (indicator) {
        indicator.textContent = '100%';
    }
    
    // حفظ الحجم في localStorage
    localStorage.setItem('lovingHomesFontSize', '16');
}

function loadFontSize() {
    const savedSize = localStorage.getItem('lovingHomesFontSize');
    if (savedSize) {
        const htmlElement = document.documentElement;
        htmlElement.style.fontSize = savedSize + 'px';
        
        // تحديث المؤشر بعد تحميل الصفحة (بعد ما تتكون الأزرار)
        setTimeout(function() {
            const indicator = document.getElementById('font-size-indicator');
            if (indicator) {
                const percentage = Math.round((parseFloat(savedSize) / 16) * 100);
                indicator.textContent = percentage + '%';
            }
        }, 100);
    }
}

// =========================================
// دوال الأسئلة الشائعة (FAQ)
// =========================================
function initFaq() {
    // البحث عن أزرار العرض والإخفاء
    const showButtons = document.querySelectorAll('[onclick*="showAnswer"]');
    const hideButtons = document.querySelectorAll('[onclick*="hideAnswer"]');
    
    // إذا كانت الأزرار موجودة، نعيد تعريف الأحداث
    if (showButtons.length > 0 || hideButtons.length > 0) {
        setupFaqButtons();
    }
}

function setupFaqButtons() {
    // إزالة خاصية onclick من HTML
    document.querySelectorAll('[onclick]').forEach(element => {
        const onclickAttr = element.getAttribute('onclick');
        
        if (onclickAttr.includes('showAnswer')) {
            element.removeAttribute('onclick');
            const match = onclickAttr.match(/showAnswer\((\d+)\)/);
            if (match) {
                const id = match[1];
                element.addEventListener('click', function() {
                    showAnswer(id);
                });
            }
        }
        
        if (onclickAttr.includes('hideAnswer')) {
            element.removeAttribute('onclick');
            const match = onclickAttr.match(/hideAnswer\((\d+)\)/);
            if (match) {
                const id = match[1];
                element.addEventListener('click', function() {
                    hideAnswer(id);
                });
            }
        }
    });
}

// دوال عامة للإظهار والإخفاء (متاحة للاستخدام المباشر من HTML)
function showAnswer(id) {
    const answer = document.getElementById('answer' + id);
    if (answer) {
        answer.style.display = 'block';
    }
}

function hideAnswer(id) {
    const answer = document.getElementById('answer' + id);
    if (answer) {
        answer.style.display = 'none';
    }
}

// =========================================
// دوال إضافية مفيدة
// =========================================

// التمرير السلس للروابط الداخلية
document.addEventListener('click', function(e) {
    const target = e.target.closest('a[href^="#"]');
    if (target) {
        e.preventDefault();
        const href = target.getAttribute('href');
        if (href !== '#') {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
});

// رسالة ترحيب في الكونسول
console.log(`
🐾 مرحباً بكم في موقع لوفينق هومز 🐾
📍 هونج كونج - فندق فاخر للكلاب
🌟 تم تحميل الجافاسكريبت بنجاح
`);