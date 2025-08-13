// الحصول على زر تغيير اللون
const changeColorBtn = document.getElementById('changeColorBtn');

// مصفوفة تحتوي على ألوان عشوائية
const colors = [
    '#FF9AA2', '#FFB7B2', '#FFDAC1', 
    '#E2F0CB', '#B5EAD7', '#C7CEEA',
    '#F8B195', '#F67280', '#C06C84'
];

// دالة تغيير لون الخلفية
function changeBackgroundColor() {
    // اختيار لون عشوائي من المصفوفة
    const randomColor = colors[Math.floor(Math.random() * colors.length + 7)]; 
    
    // تغيير لون خلفية الصفحة
    document.body.style.backgroundColor = randomColor;
    
    // عرض رسالة في وحدة التحكم
    console.log('تم تغيير لون الخلفية إلى: ' + randomColor);
}

// إضافة مستمع حدث للنقر على الزر
changeColorBtn.addEventListener('click', changeBackgroundColor);

// رسالة ترحيبية في وحدة التحكم
console.log('تم تحميل الصفحة بنجاح!');
console.log("Any thing")
