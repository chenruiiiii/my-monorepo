import styled from 'styled-components'

// --- 2. 分类选择面板样式 (参考图1) ---
export const CategoryPopoverWrapper = styled.div`
  /* 定位：通常在“选择分类”按钮下方 */
  position: absolute;
  top: 45px; /* 根据实际 Header 高度调整 */
  left: -8%;
  z-index: 99;

  width: 700px; /* 弹窗宽度 */
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  padding-bottom: 20px;

  /* 顶部小三角箭头 (可选，还原网易云细节) */
  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 110px; /* 对应上方按钮位置 */
    width: 16px;
    height: 16px;
    background: #fff;
    border-top: 1px solid #ccc;
    border-left: 1px solid #ccc;
    transform: rotate(45deg);
  }

  /* 顶部：全部风格按钮区域 */
  .popover-header {
    height: 60px;
    padding-left: 20px;
    border-bottom: 1px solid #e6e6e6;
    display: flex;
    align-items: center;

    .all-btn {
      display: inline-block;
      width: 90px;
      height: 26px;
      line-height: 26px;
      text-align: center;
      background: #fcfcfc;
      border: 1px solid #000;
      border-radius: 3px;
      font-size: 12px;
      color: #333;
      cursor: pointer;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  /* 列表区域 */
  .category-list {
    /* 每一行 (语种、风格...) */
    .row {
      display: flex;

      /* 左侧：分类标题 (图标+文字) */
      .row-label {
        width: 90px;
        padding-top: 15px;
        padding-right: 15px;
        display: flex;
        align-items: flex-start; /* 图标文字顶对齐 */
        justify-content: flex-end;
        border-right: 1px solid #e6e6e6; /* 纵向分割线 */
        font-weight: bold;

        .icon-wrap {
          margin-right: 8px;
          /* 这里可以使用 width/height + background-image 来放雪碧图 */
          color: #999;
        }

        span {
          font-size: 12px;
          color: #333;
          margin-top: 3px;
        }
      }

      /* 右侧：具体的标签列表 */
      .row-content {
        flex: 1;
        padding: 16px 15px 0 15px;
        line-height: 24px;

        /* 每一行最后一项底部的间距 */
        padding-bottom: 16px;

        /* 只有不是最后一行的才有横向分割线 */
        border-bottom: 1px solid #e6e6e6;

        display: flex;
        flex-wrap: wrap;
        gap: 0 10px; /* 控制标签间距 */

        .item-link {
          font-size: 12px;
          color: #333;
          cursor: pointer;
          white-space: nowrap;

          &:hover {
            text-decoration: underline;
          }
        }

        /* 竖线分隔符 | */
        .divider {
          color: #d8d8d8;
          font-size: 10px;
          margin: 0 2px;
        }
      }

      /* 移除最后一行的底部分割线 */
      &:last-child {
        .row-content {
          border-bottom: none;
        }
      }
    }
  }
`
