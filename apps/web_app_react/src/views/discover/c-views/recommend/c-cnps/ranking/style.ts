import { Card, List } from 'antd'
import styled from 'styled-components'

export const RankingWrapper = styled.div`
  margin: 0 auto 30px;
`
export const RankSection = styled.div`
  background: #f4f4f4;
  border: 1px solid #d3d3d3;
  margin: 20px 0 auto;

  .rank-col {
    padding-top: 20px;
  }
  .border-r {
    border-right: 1px solid #d3d3d3;
  }
`

// 复写 Antd List 样式
export const RankCard = styled(Card)`
  background: transparent;
  .ant-card-body {
    padding: 0;
  }

  .rank-header {
    display: flex;
    padding: 0 0 20px 19px;

    .rank-cover {
      width: 80px;
      height: 80px;
      position: relative;
      img {
        width: 100%;
        height: 100%;
      }
      box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2);
    }

    .rank-info {
      margin: 6px 0 0 10px;
      h3 {
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 10px;
      }

      .icon-btn {
        font-size: 22px;
        color: #bfbfbf;
        cursor: pointer;
        &:hover {
          color: #666;
        }
        &.play:hover {
          color: #c10d0c;
        }
      }
    }
  }

  .rank-footer {
    height: 32px;
    line-height: 32px;
    background-color: #e8e8e8;
    text-align: right;
    padding-right: 10px;
    font-size: 12px;
    a {
      color: #000;
    }
  }
`

export const StyledListItem = styled(List.Item)<{ $isEven: boolean }>`
  height: 32px;
  padding: 0 10px !important; // 覆盖 Antd 默认 padding
  background-color: ${(props) => (props.$isEven ? '#e8e8e8' : 'transparent')}; // 斑马纹
  display: flex;
  align-items: center;

  &:hover {
    .song-name {
      width: 100px;
    } // 挤压文字空间
    .hover-actions {
      display: block;
    }
  }

  .rank-num {
    width: 35px;
    text-align: center;
    font-size: 16px;

    .top-three {
      color: #c10d0c;
    }
  }

  .song-name {
    flex: 1;
    overflow: hidden;
    color: #000;
  }

  .hover-actions {
    display: none; // 默认隐藏
    width: 80px;
    text-align: right;

    .action-icon {
      margin-left: 6px;
      color: #999;
      cursor: pointer;
      &:hover {
        color: #666;
      }
    }
  }
`
