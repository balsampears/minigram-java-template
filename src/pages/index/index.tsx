import { View, Text } from '@tarojs/components'
import { AtButton, AtList, AtListItem } from 'taro-ui'
import Taro from '@tarojs/taro'
import './index.scss'

export default function IndexPage() {
  const handleGoColumns = () => {
    Taro.switchTab({ url: '/pages/columns/index' })
  }

  return (
    <View className="index-page">
      <View className="header">
        <Text className="title">欢迎使用MiniGram{'\n'}</Text>
        <Text className="subtitle">基于 Taro + Taro UI 的多端小程序</Text>
      </View>

      <AtList>
        <AtListItem title="去栏目看看" note="底部也可切换 Tab" arrow="right" onClick={handleGoColumns} />
      </AtList>

      <View className="actions">
        <AtButton type="primary">主要按钮</AtButton>
      </View>
    </View>
  )
}
