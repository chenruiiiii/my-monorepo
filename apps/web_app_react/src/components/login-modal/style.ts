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
    padding: 40px 0 10px 0;
    background-color: #fff;
  }

  .login-content-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    flex-direction: column;
  }
  .upper {
    display: flex;
    flex-wrap: nowrap;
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

  /* --- 基础弹窗框架 (复用之前) --- */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-container {
    width: 530px;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 5px 16px rgba(0, 0, 0, 0.8);
    overflow: hidden;
    position: relative; /* 为了定位右下角角标 */
    font-family: Arial, Helvetica, sans-serif;
  }

  .modal-header {
    background: #2d2d2d;
    height: 38px;
    line-height: 38px;
    padding: 0 18px;
    display: flex;
    justify-content: space-between;
    font-weight: bold;
    color: #fff;
    border-bottom: 1px solid #191919;
  }
  .close-btn {
    color: #888;
    font-size: 20px;
    cursor: pointer;
  }
  .close-btn:hover {
    color: #fff;
  }

  .modal-body {
    padding: 30px 40px;
  }

  /* =========================================
   模式 1: 主选择页 (Main View) - 对应图片 image_52176e
   ========================================= */
  .login-main-view {
    display: flex;
    min-height: 220px;
  }

  .main-left {
    width: 234px;
    padding: 0 35px 3px 0;
    border-right: 1px dotted #ccc; /* 中间的虚线分隔 */
    text-align: center;
  }

  .platform-img {
    width: 200px; /* 那个手机电脑云端的图 */
    height: 120px;
    object-fit: contain;
    margin-bottom: 20px;
    /* 如果没有图，暂时用灰色块代替 */
    background: #f7f7f7;
  }

  .btn-phone-login {
    width: 100%;
    height: 31px;
    background: #2e7ecb;
    color: #fff;
    border: 1px solid #2868c8;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  }
  .btn-phone-login:hover {
    background: #3b8ade;
  }

  .main-right {
    flex: 1;
    padding-left: 35px;
  }

  .social-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    gap: 10px;
    flex-direction: column;
  }
  .social-list li {
    font-size: 12px;
    color: #333;
    height: 38px;
    line-height: 38px;
    cursor: pointer;
    display: flex;
    align-items: center;
  }
  /* .social-list li:hover {
    text-decoration: underline;
  } */
  /* agree checkbox */
  .agree {
    margin-top: 10px;
  }
  .agree-link {
    font-size: 8px;
    color: #88bbe8;
  }
  .agree-link:hover {
    color: #88bbe8;
  }

  /* 模拟图标 */
  .icon-wx,
  .icon-qq,
  .icon-wb,
  .icon-mail {
    display: inline-block;
    width: 38px;
    height: 38px;
    margin-right: 10px;
    border-radius: 50%;
    background: #eee; /* 雪碧图占位 */
    color: #fff;
  }
  .social-list li span {
    display: inline-block;
    padding: 0 10px;
    border-radius: 20px;
    text-align: center;
  }
  .icon-wx {
    color: #55c361;
  }
  .icon-qq {
    color: #5ab5e8;
  }
  .icon-wb {
    color: #ea5d5c;
  }
  .icon-mail {
    color: #dd6352;
    box-sizing: border-box;
  }

  /* 底部条款 */
  .modal-bottom-terms {
    padding: 0 40px 20px; /* 位于 body 外部 */
    font-size: 12px;
    color: #666;
    display: flex;
    align-items: center;
  }
  .modal-bottom-terms input {
    margin-right: 5px;
  }

  /* =========================================
   模式 2: 扫码页 (QR View) - 对应图片 image_52fff1
   ========================================= */
  .login-qr-view {
    text-align: center;
  }
  .qr-content {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
  }
  .guide-phone {
    width: 125px;
    margin-right: 30px;
  }
  .qr-area {
    width: 200px;
    text-align: center;
  }
  .qr-title {
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 10px;
  }
  .qr-code-img {
    width: 130px;
    height: 130px;
  }
  .qr-text {
    font-size: 12px;
    color: #666;
    margin-top: 10px;
  }
  .qr-text a {
    color: #0c73c2;
    text-decoration: none;
  }
  .btn-round-outline {
    border: 1px solid #979797;
    border-radius: 15px;
    background: transparent;
    padding: 5px 30px;
    font-size: 12px;
    cursor: pointer;
  }

  /* =========================================
   模式 3: 邮箱登录页 (Email View) - 对应图片 image_5216d8
   ========================================= */
  .login-email-view {
    width: 70%;
    margin: 0 auto; /* 居中一个小表单 */
  }

  .input-group {
    margin-bottom: 10px;
  }
  .input-group:nth-child(2) {
    display: flex;
    flex-wrap: nowrap;
    gap: 20px;
  }
  .input-group input {
    width: 100%;
    height: 45px;
    border: 1px solid #e5e5e5;
    border-radius: 2px;
    padding: 0 15px;
    box-sizing: border-box;
    font-size: 13px;
    border-radius: 20px;
  }

  .btn-red-block {
    width: 100%;
    height: 38px;
    background: #da4545; /* 鲜艳的红色 */
    color: #fff;
    border: none;
    border-radius: 15px;
    font-size: 14px;
    cursor: pointer;
    margin-top: 10px;
  }
  .btn-red-block:hover {
    background: #c72e2e;
  }
  input + .btn-red-block {
    margin-top: 3px;
  }
  .email-footer {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    font-size: 12px;
    color: #666;
  }
  .link-back {
    color: #0c73c2;
    cursor: pointer;
  }
  .link-forget {
    cursor: pointer;
  }

  /* =========================================
   右下角切角逻辑 (Corner Trigger)
   ========================================= */
  .qr-corner-trigger {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 52px;
    height: 52px;
    cursor: pointer;
  }
  /* 这里用 CSS 画一个三角形切角，或者直接用背景图 */
  .corner-icon {
    width: 100%;
    height: 100%;
    background: url('https://s2.music.126.net/style/web2/img/qr_login_icon.png') no-repeat;
    background-size: contain;
  }
`
