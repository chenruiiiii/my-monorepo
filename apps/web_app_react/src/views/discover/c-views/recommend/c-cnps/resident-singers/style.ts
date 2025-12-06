import styled from 'styled-components'

export const SingerWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 10px 0;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0; /* 列表项之间的分隔线 */

  &:last-child {
    border-bottom: none; /* 最后一个不显示底部边框 */
  }
  .list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 10px auto;
    .item {
      width: 100%;
      display: flex;
      flex-wrap: nowrap;
      border: 0cap.5px solid #f0f0f0;
    }
  }
`
// 列表项头像/封面图
export const Avatar = styled.img`
  width: 62px;
  height: 62px;
  object-fit: cover;
  margin-right: 10px;
  flex-shrink: 0; /* 防止头像被压缩 */
`

// 列表项内容区
export const ItemContent = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0; /* 允许内容缩小 */
`

// 列表项名称
export const ItemName = styled.div`
  font-weight: normal;
  color: #333;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

// 列表项描述
export const ItemDescription = styled.div`
  font-size: 12px;
  color: #777;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 3px;
`

export const SingerButton = styled.div`
  margin: 10px auto 30px;
`
