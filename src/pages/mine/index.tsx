import { View, Text } from '@tarojs/components'
import { AtAvatar, AtList, AtListItem, AtButton } from 'taro-ui'
import Taro from '@tarojs/taro'
import avatarPlaceholder from '../../assets/avatar-placeholder.png'
import './index.scss'

const PROFILE = {
  name: '未登录用户',
  desc: '这是一段个人描述，可后续改为接口返回的简介。',
}

export default function MinePage() {
  const handleAction = (key: string) => {
    Taro.showToast({ title: `${key}（占位）`, icon: 'none' })
  }

  const handleAbout = () => {
    Taro.navigateTo({ url: '/pages/about/index' })
  }

  const handleLogout = () => {
    Taro.removeStorageSync('token')
    Taro.showToast({ title: '已退出登录', icon: 'success' })
  }

  return (
    <View className="mine-page">
      <View className="mine-page__header">
        <AtAvatar circle image={avatarPlaceholder} size="large" className="mine-page__avatar" />
        <View className="mine-page__meta">
          <Text className="mine-page__name">{PROFILE.name}</Text>
          <Text className="mine-page__desc">{PROFILE.desc}</Text>
        </View>
      </View>

      <AtList>
        <AtListItem
          title="操作栏1"
          arrow="right"
          onClick={() => handleAction('操作栏1')}
        />
        <AtListItem
          title="操作栏2"
          arrow="right"
          onClick={() => handleAction('操作栏2')}
        />
        <AtListItem
          title="操作栏3"
          arrow="right"
          onClick={() => handleAction('操作栏3')}
        />
        <AtListItem title="关于" note="了解更多" arrow="right" onClick={handleAbout} />
      </AtList>

      <View className="mine-page__footer">
        <AtButton type="secondary" className="mine-page__logout" onClick={handleLogout}>
          退出登录
        </AtButton>
      </View>
    </View>
  )
}
