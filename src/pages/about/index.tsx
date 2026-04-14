import { View } from '@tarojs/components'
import { Cell } from '@nutui/nutui-react-taro'
import './index.scss'

export default function AboutPage() {
  return (
    <View className="about-page">
      <Cell.Group title="项目信息">
        <Cell title="框架" description="Taro 4" />
        <Cell title="UI 组件" description="NutUI React" />
        <Cell title="支持平台" description="微信小程序 / 抖音小程序" />
      </Cell.Group>
    </View>
  )
}
