import { StyleSheet, Dimensions } from 'react-native';
import { FontFamily } from '../../assets/fonts/FontFamily';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFC',
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 23,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 11,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: '#FFF',
    marginRight: 20,
  },
  downArrow: {
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#5798C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 17,
  },
  headerIcon: {
  },
  badgeContainer: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#37B7FE',
    width: 13,
    height: 13,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontFamily: FontFamily.medium,
  },
  redView: {
    position: 'absolute',
    height: 5,
    width: 5,
    backgroundColor: '#E10F0F',
    borderRadius: 100,
    top: 10,
    right: 10
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 32,
    borderWidth: 1,
    borderColor: '#5798C4',
    width: '74%',
  },
  searchIcon: {
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontFamily: FontFamily.regular,
    fontSize: 12,
    paddingVertical: 0,
    alignSelf: 'stretch',
    paddingHorizontal: 5
  },
  content: {
  },
  greetingText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 20,
    color: '#004C8C',
  },
  quickLinksContainer: {
    marginBottom: 18,
  },
  quickLinkItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 79,
  },
  quickLinkIcon: {
    width: 50,
    height: 50,
    resizeMode: 'stretch',
    marginBottom: 5
  },
  quickLinkText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: '#000',
    textAlign: 'center'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginHorizontal: 24
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: '#034175',
  },
  announcementBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 7,
  },
  announcementBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontFamily: FontFamily.medium,
  },
  addIcon: {
  },
  announcementScroll: {
    paddingBottom: 29,
    paddingLeft: 24,
    paddingRight: 13
  },
  announcementCard: {
    width: width * 0.65,
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginRight: 11,
    shadowColor: '#C6C6C6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 3,
    borderLeftColor: '#37B7FE',
  },
  announcementCardActive: {
    borderLeftColor: '#034175',
  },
  announcementCardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: '#000',
    marginBottom: 10,
  },
  announcementCardDesc: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: '#000',
    marginBottom: 10,
    lineHeight: 18,
  },
  announcementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 6,
  },
  authorName: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: '#034175',
  },
  announcementDate: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: '#000',
    opacity: 0.22
  },
  servicesTitle: {
    marginTop: 0,
    marginBottom: 10,
    marginHorizontal: 24
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 24
  },
  serviceItem: {
    width: (Dimensions.get('screen').width - 48 - 22) / 2,
    backgroundColor: '#FFF',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginBottom: 15,
    shadowColor: '#727272',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 1.7,
    elevation: 3,
  },
  serviceIcon: {
    width: 36,
    height: 36,
    marginRight: 12
  },
  serviceText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: '#000',
    marginRight: 5,
    flexShrink: 1,
  },
  adBannerContainer: {
    marginTop: 5,
    marginBottom: 20,
    borderRadius: 8,
    marginHorizontal: 24
  },
  adBannerGradient: {
    flexDirection: 'row',
    height: 156,
    justifyContent: 'space-between',
    borderRadius: 8,
    overflow: 'hidden',
  },
  adContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  adTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 22,
    color: '#FFF',
    marginBottom: 18,
    lineHeight: 22,
  },
  adButton: {
    backgroundColor: '#1C79B5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  adButtonText: {
    color: '#FFF',
    fontFamily: FontFamily.medium,
    fontSize: 12,
  },
  adImageWrapper: {
    width: 182,
    height: 182,
    overflow: 'hidden',
    borderRadius: 1000,
    marginTop: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#449BD0',
    marginLeft: -30
  },
  adImage: {
    width: 151,
    height: 151,
    borderRadius: 1000,
  },
  shopsNearText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: '#000'
  },
  seeAllText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: '#37B7FE',
  },
  shopsScroll: {
    paddingBottom: 20,
    paddingLeft: 24,
    paddingRight: 8
  },
  shopCard: {
    width: width * 0.46,
    backgroundColor: '#FFF',
    borderRadius: 18,
    marginRight: 16,
    shadowColor: '#959292',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 10,
  },
  shopImage: {
    width: '100%',
    height: 131,
    borderRadius: 10,
    marginBottom: 8,
  },
  shopCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shopName: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: '#000',
    flex: 1,
    marginBottom: 7
  },
  shopGoButton: {
    marginLeft: 16,
  },
  shopGoIcon: {
    width: 27,
    height: 27,
  },
});
