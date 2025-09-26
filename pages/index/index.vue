<template>
	<view class="content">
		<view class="topbar">
			<image src="https://static.21cake.com/themes/wap/img/logo.png"></image>
		</view>
		<view class="fill"></view>
		
		<view class="swiper-container">
			<swiper class="swiper" circular :indicator-dots="true" :autoplay="true" :interval="3000">
				<swiper-item v-for="(banner, index) in banners" :key="index">
					<view class="swiper-item">
						<image :src="banner" mode="aspectFill"></image>
					</view>
				</swiper-item>
			</swiper>
		</view>
		
		<view class="uni-flex uni-row">
			<view class="flex-item" style="margin:0 20rpx;">新客满298送切片蛋糕</view>
			<view class="flex-item" style="margin:0 20rpx;">满100包邮</view>
			<view class="flex-item" style="margin:0 20rpx;">全程冷链配送</view>
		</view>
		
		<view class="uni-flex uni-row ico">
			<view class="flex-item" v-for="(icon, index) in icons" :key="index">
				<image :src="icon.url"></image>
				<text>{{icon.name}}</text>
			</view>
		</view>
		
		<view class="goods" v-for="(item, index) in goods" :key="index" @click="toDetail(item.id)">
			<view class="list">
				<view class="cover">
					<image :src="item.image" mode="aspectFill"></image>
				</view>
				<view class="text">
					<view class="cart" @click.stop="addToCart(item)">
						<image src="https://img.icons8.com/ios-filled/30/ffffff/shopping-cart.png"></image>
					</view>
					<view>
						<text class="name">{{item.name}}</text>
						<text class="price">{{item.price}}</text>
						<text class="size">元{{item.weight}}g</text>
					</view>
				</view>
				<view>
					<text class="des">{{item.description}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	// 直接内联模拟数据，避免导入问题
	const mockBanners = [
		"https://img95.699pic.com/photo/50021/5751.jpg_wh860.jpg",
		"https://img95.699pic.com/photo/60065/1774.jpg_wh860.jpg",
		"https://img95.699pic.com/photo/60066/7110.jpg_wh860.jpg"
	];

	const mockIcons = [
		{id: 1, url: "/static/img/bread.png", name: "面包"},
		{id: 2, url: "/static/img/tea.png", name: "下午茶"},
		{id: 3, url: "/static/img/cake2.png", name: "蛋糕"},
		{id: 4, url: "/static/img/cake1.png", name: "品牌专区"}
	];

	const mockGoods = [
		{
			id: 1,
			image: "https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg",
			name: "皮尔德（H B D）",
			price: 198,
			weight: 454,
			description: "猪年限定版",
			detail: "精选优质原料，口感绵密，甜度适中，是节日庆典的完美选择。",
			images: [
				"https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg",
				"https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg"
			]
		},
		{
			id: 2,
			image: "https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg",
			name: "巧克力慕斯",
			price: 168,
			weight: 500,
			description: "经典口味",
			detail: "浓郁巧克力风味，丝滑口感，带给您极致享受。",
			images: [
				"https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg",
				"https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg"
			]
		},
		{
			id: 3,
			image: "https://img95.699pic.com/photo/30413/9426.jpg_wh860.jpg",
			name: "水果奶油蛋糕",
			price: 158,
			weight: 480,
			description: "新鲜水果",
			detail: "新鲜水果搭配轻盈奶油，清新不腻，适合各种场合。",
			images: [
				"https://img95.699pic.com/photo/30413/9426.jpg_wh860.jpg",
				"https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg"
			]
		},
		{
			id: 4,
			image: "https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg",
			name: "芝士蛋糕",
			price: 188,
			weight: 460,
			description: "浓郁芝士",
			detail: "浓郁芝士风味，口感细腻，是芝士爱好者的不二之选。",
			images: [
				"https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg",
				"https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg"
			]
		}
	];
	
	export default {
		data() {
			return {
				banners: mockBanners,
				icons: mockIcons,
				goods: mockGoods
			}
		},
		onShow() {
			uni.showTabBar();
		},
		methods: {
			toDetail(productId) {
				// 使用绝对路径，确保跳转正确
				uni.navigateTo({
					url: `/pages/detail/detail?productId=${productId}`
				});
			},
			addToCart(item) {
			    try {
			        // 简化购物车逻辑，直接使用本地存储
			        let cartItems = uni.getStorageSync('cartItems') || [];
			        
			        // 确保 cartItems 是数组（双重保险）
			        if (!Array.isArray(cartItems)) {
			            console.warn('cartItems 不是数组，正在重置为空数组');
			            cartItems = [];
			        }
			        
			        const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
			        
			        if (existingItem) {
			            existingItem.quantity += 1;
			        } else {
			            cartItems.push({
			                ...item,
			                quantity: 1
			            });
			        }
			        
			        uni.setStorageSync('cartItems', cartItems);
			        uni.showToast({
			            title: '已添加到购物车',
			            icon: 'success'
			        });
			    } catch (error) {
			        console.error('添加购物车出错:', error);
			        // 出错时重新初始化购物车
			        uni.setStorageSync('cartItems', [{
			            ...item,
			            quantity: 1
			        }]);
			        uni.showToast({
			            title: '已添加到购物车',
			            icon: 'success'
			        })
			    }
			}
			}
		}
	
</script>

<style lang="scss" scoped>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		
		.topbar {
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			z-index: 10000;
			background: #fff;
			height: 96rpx;
			box-shadow: 0px 2px 4px 0px rgba(0,0,0,0.10);
			text-align: center;
			
			image {
				width: 60rpx;
				height: 60rpx;
				margin-top: 18rpx;
			}
		}
		
		.fill {
			width: 100%;
			height: 96rpx;
		}
		
		.swiper-container {
			width: 100%;
			
			.swiper {
				height: 400rpx;
				
				.swiper-item {
					width: 100%;
					height: 100%;
					
					image {
						width: 100%;
						height: 100%;
					}
				}
			}
		}
		
		.uni-flex.uni-row {
			width: 100%;
			padding: 20rpx 0;
			background-color: #fff;
			margin-bottom: 20rpx;
			
			.flex-item {
				flex: 1;
				text-align: center;
				font-size: 24rpx;
				color: #666;
			}
		}
		
		.ico {
			text-align: center;
			width: 100%;
			padding: 20rpx 0;
			background-color: #fff;
			margin-bottom: 20rpx;
			
			.flex-item {
				flex: 1;
				display: flex;
				flex-direction: column;
				align-items: center;
				
				image {
					width: 116rpx;
					height: 116rpx;
					display: block;
					margin-bottom: 10rpx;
				}
				
				text {
					font-size: 24rpx;
					color: #333;
				}
			}
		}
		
		.goods {
			width: 90%;
			border-top: 1px solid #B2B2B2;
			margin-top: 20rpx;
			
			.list {
				margin: 50rpx 0;
				box-shadow: 0 4px 8px 0 rgba(0,0,0,0.1);
				border-radius: 8rpx;
				background-color: #fff;
				overflow: hidden;
				
				.cover {
					width: 100%;
					height: 396rpx;
					
					image {
						width: 100%;
						height: 100%;
					}
				}
				
				.text {
					padding: 20rpx 20rpx 10rpx;
					position: relative;
					
					.cart {
						position: absolute;
						right: 20rpx;
						top: 20rpx;
						width: 80rpx;
						height: 80rpx;
						border-radius: 50%;
						box-shadow: 0px 2px 4px 0px rgba(0,0,0,0.10);
						display: flex;
						justify-content: center;
						align-items: center;
						background-color: #C69C6D;
						
						image {
							width: 40rpx;
							height: 40rpx;
						}
					}
					
					.name {
						font-weight: bold;
						font-size: 30rpx;
						color: #322418;
						display: block;
						margin-bottom: 10rpx;
					}
					
					.price {
						color: #C69C6D;
						font-size: 32rpx;
						font-weight: bold;
						margin-right: 10rpx;
					}
					
					.size {
						color: #b2b2b2;
						font-size: 24rpx;
					}
				}
				
				.des {
					padding: 0 20rpx 20rpx;
					color: #442818;
					font-size: 24rpx;
				}
			}
		}
	}
</style>