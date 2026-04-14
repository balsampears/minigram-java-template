import { View, Text } from '@tarojs/components'
import './index.scss'

export default function NewsPage() {
  return (
    <View className="news-page">
      <Text className="news-page__title">资讯</Text>
      <Text className="news-page__desc">资讯列表将在此展示，可后续接入接口与列表组件。</Text>
    </View>
  )
}
