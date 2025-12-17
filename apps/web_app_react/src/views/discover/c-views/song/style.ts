import styled from 'styled-components'

export const SongWrapper = styled.div`
  display: flex;
  padding: 40px 0 0;
  background-color: #f5f5f5;

  .content {
    display: flex;
    width: 100%;
    padding: 20px;
    background-color: #fff;
    border: 1px solid #d3d3d3;
  }

  .left {
    flex: 1;
    display: flex;
  }

  .right {
    width: 270px;
    padding-left: 30px;
    border-left: 1px solid #e6e6e6;
  }
`

export const CommentWrapper = styled.div`
  margin-top: 40px;
`

