function showTab(tabId) {
    // 隐藏所有内容
    const contents = document.querySelectorAll('.pricing-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    // 取消所有按钮的活跃状态
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    
    // 显示选中的内容
    document.getElementById(tabId).classList.add('active');
    
    // 设置按钮活跃状态
    event.currentTarget.classList.add('active');
}

// 订单上传弹窗功能
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('orderModal');
    const btn = document.getElementById('uploadOrderBtn');
    const closeBtn = document.querySelector('.close-modal');
    const orderForm = document.getElementById('orderForm');
    const imageInput = document.getElementById('orderImage');
    const imagePreview = document.getElementById('imagePreview');
    
    // 打开弹窗
    btn.addEventListener('click', function() {
        modal.style.display = 'block';
    });
    
    // 关闭弹窗
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // 图片预览功能
    imageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="订单截图预览">`;
            };
            reader.readAsDataURL(file);
        } else {
            imagePreview.innerHTML = '';
        }
    });
    
    // 表单提交
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        alert(`订单已提交！我们将尽快审核并发送订阅地址至您的邮箱：${email}`);
        modal.style.display = 'none';
        orderForm.reset();
        imagePreview.innerHTML = '';
    });
})

// 添加页面滚动效果
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.75) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// 页面加载时的动画效果
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = `all 0.5s ease ${index * 0.1}s`;
    });
    
    setTimeout(() => {
        sections.forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        });
    }, 100);
});