import styled from 'styled-components'

export const HeaderV2Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #ddd;
`

export const Title = styled.h3`
  font-size: 14px;
  font-weight: bold;
  color: #333;
  margin: 0;
  padding: 0;
`

export const ViewAllLink = styled.a`
  font-size: 12px;
  color: #999;
  text-decoration: none;
  &:hover {
    color: #333;
  }
`
