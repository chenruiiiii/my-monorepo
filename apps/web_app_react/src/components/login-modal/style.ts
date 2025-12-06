import styled from 'styled-components'

export const LoginModalWrapper = styled.div`
  /* --- 遮罩层 --- */
  /* .modal-overlay { */
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5); /* 半透明黑底 */
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  /* } */

  /* --- 弹窗容器 --- */
  .modal-container {
    width: 530px;
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0 5px 16px rgba(0, 0, 0, 0.8);
    overflow: hidden; /* 防止圆角溢出 */
    font-family: 'Microsoft YaHei', Arial, sans-serif;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* --- 1. 头部样式 --- */
  .modal-header {
    height: 38px;
    line-height: 38px;
    background-color: #2d2d2d; /* 网易云经典的深灰黑 Header */
    padding: 0 18px;
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #191919;
    font-weight: bold;
  }

  .header-title {
    color: #fff;
    font-size: 14px;
  }

  .close-btn {
    color: #888;
    font-size: 20px;
    cursor: pointer;
    font-weight: normal;
  }
  .close-btn:hover {
    color: #fff;
  }

  /* --- 2. 主体布局 --- */
  .modal-body {
    padding: 40px 0 20px 0;
    background-color: #fff;
  }

  .login-content-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
  }

  /* 左侧手机示意图 */
  .login-guide-img {
    position: relative;
    width: 125px;
    height: 220px;
    margin-right: 30px;
    /* 如果没有真实图片，用灰色背景占位 */
    /* background: url('...') no-repeat; */
  }
  .scan {
    background-position: 0 0 !important;
  }

  .guide-img-placeholder {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.3; /* 仅作示意 */
  }
  .scan-corner {
    width: 20px;
    height: 20px;
    border: 2px solid #c20c0c;
    /* 简单的 CSS 画框框 */
  }

  /* 右侧二维码 */
  .login-qr-section {
    width: 200px;
    text-align: center;
  }

  .qr-title {
    font-size: 18px;
    font-weight: 500;
    color: #333;
    margin: 0 0 10px 0;
  }

  .qr-box {
    width: 130px;
    height: 130px;
    margin: 0 auto;
  }

  .qr-img {
    width: 100%;
    height: 100%;
  }

  .qr-tip {
    font-size: 12px;
    color: #666;
    margin-top: 10px;
  }

  .link-blue {
    color: #0c73c2;
    text-decoration: none;
  }
  .link-blue:hover {
    text-decoration: underline;
  }

  /* --- 3. 底部按钮 --- */
  .modal-footer {
    text-align: center;
    margin-top: 10px;
  }

  .btn-switch-mode {
    background-color: transparent;
    border: 1px solid #979797;
    border-radius: 15px; /* 胶囊形状 */
    height: 28px;
    line-height: 26px; /* 减去边框 */
    padding: 0 30px;
    font-size: 12px;
    color: #333;
    cursor: pointer;
    outline: none;
    transition: all 0.2s;
  }

  .btn-switch-mode:hover {
    background-color: #f2f2f2;
  }
`
