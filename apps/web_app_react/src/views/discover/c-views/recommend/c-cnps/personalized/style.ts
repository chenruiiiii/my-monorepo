import styled from 'styled-components'

export const PersonalizedWrapper = styled.div`
  margin: 30px auto 80px;
  .personalized-list {
    display: flex;
    flex-wrap: wrap;
    gap: 40px;

    .left {
      box-sizing: content-box;
      width: 140px;
      height: 140px;
      margin-top: 15px;
      .upper > .week {
        width: 140px;
        height: 30px;
        line-height: 30px;
        background-color: ${(props) => props.theme.color.theme};
        color: ${(props) => props.theme.color.white};
        border-radius: ${(props) => props.theme.borderRadius.middle}
          ${(props) => props.theme.borderRadius.middle} 0 0;
        text-align: center;
      }
      .upper > .day {
        width: 140px;
        height: 110px;
        line-height: 110px;
        font-size: 90px;
        font-weight: 600;
        text-align: center;
        background-color: #ddd;
        border-radius: 0 0 ${(props) => props.theme.borderRadius.middle} 5px;
      }
    }

    .right {
      display: flex;
      flex-wrap: nowrap;
      gap: 40px;
    }
  }
`
