import styled from 'styled-components'

export const NavWrapper = styled.div`
  height: 30px;
  color: #fff;
  background-color: #C20C0C;

  .nav {
    display: flex;
    justify-content: space-between;
    padding: 0 180px;
    position: relative;

    .item {
      a {
        display: inline-block;
        height: 20px;
        line-height: 20px;
        padding: 0 13px;
        margin: 7px 17px 0;
        color: #fff;
        font-size: 12px;

        &:hover,
        &.active {
          text-decoration: none;
          background-color: #9b0909;
          border-radius: 20px;
        }
      }
    }
  }
`
