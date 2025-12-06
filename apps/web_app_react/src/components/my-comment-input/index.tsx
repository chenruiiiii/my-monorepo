import React, { memo, useState } from 'react'
import type { ReactNode } from 'react'
import { Avatar, Button } from 'antd'
import { GlobalOutlined, MehOutlined, SmileOutlined, UserOutlined } from '@ant-design/icons'
import AreaHeaderV4 from '../area-header-v4'
import TextArea from 'antd/es/input/TextArea'
import Picker from '@emoji-mart/react'
import emojiData from '@emoji-mart/data'
import { CommentInputWrapper } from './styles'
import { icon18 } from '@/utils/editor'

interface IProps {
  children?: ReactNode
}

const MyCommentArea: React.FC<IProps> = () => {
  const [value, setValue] = useState('')
  const [showPicker, setShowPicker] = useState(false)
  const [isLogin, setIsLogin] = useState(false)
  // 选择emoji
  const selectEmoji = (emoji: any) => {
    setValue(value + emoji.native)
  }

  // 切换面板显示
  const togglePicker = () => {
    setShowPicker(!showPicker)
  }
  return (
    <CommentInputWrapper>
      <AreaHeaderV4 title="评论" leftContent="共9000000条评论"></AreaHeaderV4>
      <div className="editor">
        <div className="left">
          <Avatar shape="square" size={64} icon={<UserOutlined />} />
        </div>
        <div className="right">
          <TextArea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="评论"
            autoSize={{ minRows: 3, maxRows: 5 }}
          />
          <div className="bottom">
            <div className="icon-group">
              {/* 点击笑脸切换 Emoji 面板 */}
              <SmileOutlined className="icon emoji-icon" onClick={togglePicker} />
              <GlobalOutlined className="icon" title="此处应为 @ 图标" />
            </div>

            <div className="action-group">
              <span>140</span>
              <button>评论</button>
            </div>
          </div>

          {/* Emoji 选择器：绝对定位显示 */}
          {showPicker && (
            <div className="emoji-picker-container">
              <Picker
                data={emojiData}
                onEmojiSelect={selectEmoji}
                locale="zh"
                previewPosition="none" // 隐藏底部预览条，使面板更紧凑
                theme="light"
              />
            </div>
          )}
        </div>
      </div>
      {isLogin && (
        <div className="login-warning">
          <p>
            <span>登录</span>后查看精彩评论
          </p>
          <Button color="danger" variant="solid">
            立即登录
          </Button>
        </div>
      )}
      <div className="commentArea">评论区</div>
    </CommentInputWrapper>
  )
}

export default memo(MyCommentArea)
