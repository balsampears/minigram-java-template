import { View } from '@tarojs/components'
import { AtList, AtListItem } from 'taro-ui'
import './index.scss'

export default function AboutPage() {
  return (
    <View className="about-page">
      <AtList>
        <AtListItem title="框架" extraText="Taro 4" />
        <AtListItem title="UI 组件" extraText="Taro UI" />
        <AtListItem title="支持平台" extraText="微信 / 抖音小程序" />
      </AtList>
    </View>
  )
}
