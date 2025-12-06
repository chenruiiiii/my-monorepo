import styled from 'styled-components'

export const CommentInputWrapper = styled.div`
  margin: 0 20px 40px;

  /* 头部红色下划线，如果 AreaHeaderV4 自带了边框可忽略此段 */
  .header-wrap {
    border-bottom: 2px solid #c20c0c;
    padding-bottom: 5px;
    margin-bottom: 20px;
  }

  .editor {
    display: flex;
    gap: 15px;

    .left {
      /* 头像区域 */
      flex: 1;
      border: none;
      background-color: #fff;
      padding: 0;
    }

    .right {
      flex: 12;
      padding: 0;
      position: relative; /* 为 Emoji 弹窗提供定位基准 */
      border: none;

      /* 覆盖 Antd TextArea 默认样式以匹配设计 */
      textarea.ant-input {
        resize: none;
        border-radius: 2px;
        color: #333;
        padding: 5px 6px 6px;
        box-shadow: none;

        &:focus {
          border-color: #cdcdcd; /* 保持灰色边框 */
        }
      }

      /* 底部工具栏：图标 + 按钮 */
      .bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 10px;

        .icon-group {
          display: flex;
          align-items: center;
          gap: 10px;

          /* 模拟图标样式，你可以替换为真实的 icon18 */
          .icon {
            font-size: 20px;
            cursor: pointer;
            color: #666;

            &:hover {
              color: #333;
            }
          }

          /* Emoji 图标特殊处理 */
          .emoji-icon {
            /* 如果有 sprite 图片背景可以在这里设置 */
          }
        }

        .action-group {
          display: flex;
          align-items: center;
          gap: 10px;

          span {
            color: #999;
            font-size: 12px;
          }

          /* 蓝色发布按钮 */
          button {
            width: 46px;
            height: 25px;
            background: #2e7ecb;
            color: #fff;
            border: 1px solid #2e7ecb;
            border-radius: 2px;
            cursor: pointer;
            font-size: 12px;
            padding: 0;
            line-height: 25px;

            &:hover {
              background: #3b8dd8;
            }
          }
        }
      }

      /* Emoji 选择器弹窗定位 */
      .emoji-picker-container {
        position: absolute;
        top: 35px; /* 位于工具栏下方或上方 */
        left: 0;
        z-index: 999;
        box-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
      }
    }
  }
  .login-warning {
    width: 100%;
    margin: auto;
    text-align: center;
    p {
      width: 100%;
      text-align: center;
      margin: 20px auto 20px;
      span {
        color: #2e7ecb;
      }
    }
  }
  button {
  }
`
