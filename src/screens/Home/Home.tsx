import React from 'react';
import { View, Text, ScrollView, Image, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaskedView from '@react-native-masked-view/masked-view';
import { styles } from './styles';
import { ImagePath } from '../../assets/images/Imagepath';

const Home = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom }}>
        <LinearGradient
          colors={['#094E84', '#2082C0', '#034175']}
          start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }}
          style={[styles.headerGradient, { paddingTop: insets.top + 10 }]}
        >
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <TouchableOpacity>
                <Image source={ImagePath.menuButton} style={styles.menuIcon} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.locationContainer}>
                <Text style={styles.locationText}>Ahmedabad Opal 1</Text>
                <Image source={ImagePath.downArrow} style={styles.downArrow} />
              </TouchableOpacity>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.iconButton}>
                <Image source={ImagePath.chatIcon} style={styles.headerIcon} />
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>2</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Image source={ImagePath.notificationIcon} style={styles.headerIcon} />
                <View style={styles.redView} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.searchContainer}>
            <Image source={ImagePath.searchIcon} style={styles.searchIcon} />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#71A1C4"
              style={styles.searchInput}
            />
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <MaskedView
            style={{ flexDirection: 'row', height: 29, marginBottom: 20, marginHorizontal: 24, marginTop: 18 }}
            maskElement={
              <Text style={[styles.greetingText, { backgroundColor: 'transparent' }]}>
                Good Morning Vivek!
              </Text>
            }
          >
            <LinearGradient
              colors={['#034175', '#34B0F5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ flex: 1 }}
            />
          </MaskedView>

          <View style={styles.quickLinksContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 24, paddingRight: 8 }}>
              {[
                { name: 'Gate Updates', icon: ImagePath.gateUpdatesIcon },
                { name: 'Bills', icon: ImagePath.billsIcon },
                { name: 'Visit Pass', icon: ImagePath.visitPassIcon },
                { name: 'Business', icon: ImagePath.businessIcon },
                { name: 'Gate Updates', icon: ImagePath.gateUpdatesIcon },
                { name: 'Bills', icon: ImagePath.billsIcon },
                { name: 'Visit Pass', icon: ImagePath.visitPassIcon },
                { name: 'Business', icon: ImagePath.businessIcon },
              ].map((item, index) => (
                <TouchableOpacity key={index} style={styles.quickLinkItem}>
                  <Image source={item.icon} style={styles.quickLinkIcon} resizeMode="contain" />
                  <Text style={styles.quickLinkText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionTitle}>Announcement</Text>
              <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#034175', '#34B0F5']} style={styles.announcementBadge}>
                <Text style={styles.announcementBadgeText}>2</Text>
              </LinearGradient>
            </View>
            <TouchableOpacity>
              <Image source={ImagePath.addAnnouncementIcon} style={styles.addIcon} />
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.announcementScroll}>
            <View style={[styles.announcementCard, styles.announcementCardActive]}>
              <Text style={styles.announcementCardTitle}>Power outage Announcement</Text>
              <Text style={styles.announcementCardDesc} numberOfLines={2}>The Meteropolitan Electricity Authority will temporarily cut off the power...</Text>
              <View style={styles.announcementFooter}>
                <View style={styles.authorInfo}>
                  <Image source={ImagePath.profileImage} style={styles.authorAvatar} />
                  <Text style={styles.authorName}>Rohan Mistry</Text>
                </View>
                <Text style={styles.announcementDate}>21 Aug, 2025</Text>
              </View>
            </View>

            <View style={styles.announcementCard}>
              <Text style={styles.announcementCardTitle}>Janmashtami Cele...</Text>
              <Text style={styles.announcementCardDesc} numberOfLines={2}>All residents are hereby informed that our society will be celebrating...</Text>
              <View style={styles.announcementFooter}>
                <View style={styles.authorInfo}>
                  <Image source={ImagePath.profileImage} style={styles.authorAvatar} />
                  <Text style={styles.authorName}>Rohan Mistry</Text>
                </View>
                <Text style={styles.announcementDate}>21 Aug, 2025</Text>
              </View>
            </View>
          </ScrollView>

          <Text style={[styles.sectionTitle, styles.servicesTitle]}>Services</Text>
          <View style={styles.servicesGrid}>
            {[
              { name: 'Staff', icon: ImagePath.staffIcon },
              { name: 'Pre Approved', icon: ImagePath.preApprovedIcon },
              { name: 'Amenities', icon: ImagePath.amenitiesIcon },
              { name: 'Security', icon: ImagePath.securityIcon },
              { name: 'Residents', icon: ImagePath.residentsIcon },
              { name: 'Complaint', icon: ImagePath.complaintIcon },
              { name: 'Shops', icon: ImagePath.shopsIcon },
              { name: 'Bookings', icon: ImagePath.bookingsIcon },
            ].map((service, idx) => (
              <TouchableOpacity key={idx} style={[styles.serviceItem, idx % 2 == 0 && { marginRight: 22 }]}>
                <Image source={service.icon} style={styles.serviceIcon} resizeMode="contain" />
                <Text style={styles.serviceText}>{service.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.adBannerContainer}>
            <LinearGradient colors={['#034175', '#34B0F5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.adBannerGradient}>
              <View style={styles.adContent}>
                <Text style={styles.adTitle}>Shock-proof solutions, delivered fast.</Text>
                <TouchableOpacity style={styles.adButton}>
                  <Text style={styles.adButtonText}>Contact Now</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.adImageWrapper}>
                <Image source={ImagePath.adImage} style={styles.adImage} resizeMode="cover" />
              </View>
            </LinearGradient>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.shopsNearText}>Shops Near You</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.shopsScroll}>
            <View style={styles.shopCard}>
              <Image source={ImagePath.sodaShopImage} style={styles.shopImage} />
              <View style={styles.shopCardBottom}>
                <Text style={styles.shopName}>Raghuvir Soda Shop</Text>
                <TouchableOpacity style={styles.shopGoButton}>
                  <Image source={ImagePath.goToShopsIcon} style={styles.shopGoIcon} resizeMode="contain" />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.shopCard}>
              <Image source={ImagePath.iceCreamShop} style={styles.shopImage} />
              <View style={styles.shopCardBottom}>
                <Text style={styles.shopName}>Anjana Ice-cream Shop</Text>
                <TouchableOpacity style={styles.shopGoButton}>
                  <Image source={ImagePath.goToShopsIcon} style={styles.shopGoIcon} resizeMode="contain" />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.shopCard}>
              <Image source={ImagePath.sodaShopImage} style={styles.shopImage} />
              <View style={styles.shopCardBottom}>
                <Text style={styles.shopName}>Raghuvir Soda Shop</Text>
                <TouchableOpacity style={styles.shopGoButton}>
                  <Image source={ImagePath.goToShopsIcon} style={styles.shopGoIcon} resizeMode="contain" />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;
