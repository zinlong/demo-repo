// 新功能的JavaScript代码

document.addEventListener('DOMContentLoaded', function() {
    console.log('新功能页面已加载！');
    
    // 添加点击效果
    const featureBox = document.querySelector('.feature-box');
    if (featureBox) {
        featureBox.addEventListener('click', function() {
            alert('欢迎使用新功能！');
        });
    }
    
    // 动态更新年份
    const yearElement = document.querySelector('small');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = `创建时间: ${currentYear}年`;
    }
});
