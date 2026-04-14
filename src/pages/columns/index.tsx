import { View, Text } from '@tarojs/components'
import './index.scss'

export default function ColumnsPage() {
  return (
    <View className="columns-page">
      <Text className="columns-page__title">栏目</Text>
      <Text className="columns-page__desc">栏目内容将在此展示，可后续接入业务模块。</Text>
    </View>
  )
}
