import { View } from '@tarojs/components'
import { Button, Cell } from '@nutui/nutui-react-taro'
import Taro from '@tarojs/taro'
import './index.scss'

export default function IndexPage() {
  const handleNavigate = () => {
    Taro.navigateTo({ url: '/pages/about/index' })
  }

  return (
    <View className="index-page">
      <View className="header">
        <View className="title">欢迎使用 MiniGram</View>
        <View className="subtitle">基于 Taro + NutUI React 的多端小程序</View>
      </View>

      <Cell.Group title="快速开始">
        <Cell title="关于" description="了解更多" onClick={handleNavigate} />
      </Cell.Group>

      <View className="actions">
        <Button type="primary" block>
          主要按钮
        </Button>
      </View>
    </View>
  )
}
