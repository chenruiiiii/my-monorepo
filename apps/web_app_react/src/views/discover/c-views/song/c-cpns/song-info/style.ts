import styled from 'styled-components'

export const SongInfoWrapper = styled.div`
  display: flex;

  .cover {
    position: relative;
    width: 198px;
    height: 198px;
    margin-right: 20px;
  }

  .cover img {
    width: 130px;
    height: 130px;
    margin: 34px;
    border-radius: 4px;
  }

  .info {
    flex: 1;
  }

  .title-row {
    display: flex;
    align-items: center;
    margin-bottom: 16px;

    .tag {
      display: inline-block;
      padding: 0 6px;
      height: 22px;
      line-height: 22px;
      border-radius: 3px;
      border: 1px solid #c10d0c;
      color: #c10d0c;
      margin-right: 8px;
      font-size: 12px;
    }

    .name {
      font-size: 24px;
      font-weight: 500;
      color: #333;
    }
  }

  .meta {
    font-size: 12px;
    color: #666;

    .label {
      color: #999;
      margin-right: 4px;
    }

    .artist {
      color: #0c73c2;
      cursor: pointer;
    }
  }

  .actions {
    margin-top: 16px;
    display: flex;
    gap: 8px;

    button {
      padding: 0 10px;
      height: 31px;
      border-radius: 4px;
      border: 1px solid #c4c4c4;
      background: linear-gradient(#fefefe, #e1e1e1);
      cursor: pointer;
      font-size: 12px;

      &:hover {
        background: #f3f3f3;
      }
    }
  }
`


