import styled from 'styled-components'

export const RankingWrapper = styled.div`
  background-color: #ffffff;

  .content {
    display: grid;
    grid-template-columns: 1fr 3fr;
    .left {
      width: 100%;
      border-left: 1px solid #bbb;
      border-right: 1px solid #bbb;
      background-color: #f9f9f9;
      padding-top: 30px;
    }
    .right {
      padding-top: 30px;
      background-color: #ffffff;
      border-right: 1px solid #bbb;
    }
  }
`
