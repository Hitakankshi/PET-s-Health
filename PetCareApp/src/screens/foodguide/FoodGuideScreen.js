import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { foodDatabase, getSafeFoods, getToxicFoods, searchFoods } from '../../data/foods';
import { usePets } from '../../context/PetContext';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { Ionicons } from '@expo/vector-icons';

const PET_TYPES = [
  { id: 'dog', label: 'Dog', icon: 'paw' },
  { id: 'cat', label: 'Cat', icon: 'logo-octocat' },
  { id: 'bird', label: 'Bird', icon: 'logo-twitter' },
];

const FoodGuideScreen = ({ navigation }) => {
  const { activePet } = usePets();
  const [selectedType, setSelectedType] = useState(activePet?.type || 'dog');
  const [activeTab, setActiveTab] = useState('safe');
  const [searchQuery, setSearchQuery] = useState('');
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    loadFoods();
  }, [selectedType, activeTab, searchQuery]);

  useEffect(() => {
    if (activePet?.type) {
      setSelectedType(activePet.type);
    }
  }, [activePet]);

  const loadFoods = () => {
    let foodList = [];
    
    if (searchQuery) {
      foodList = searchFoods(searchQuery, selectedType);
    } else {
      const safeFoods = getSafeFoods(selectedType).map(f => ({ ...f, type: 'safe' }));
      const toxicFoods = getToxicFoods(selectedType).map(f => ({ ...f, type: 'toxic' }));
      
      if (activeTab === 'safe') {
        foodList = safeFoods;
      } else {
        foodList = toxicFoods;
      }
    }
    
    setFoods(foodList);
  };

  const renderFoodItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.foodCard,
        item.type === 'toxic' && styles.toxicCard
      ]}
      onPress={() => navigation.navigate('FoodDetail', { food: item, petType: selectedType })}
    >
      <View style={styles.foodHeader}>
        <View style={[
          styles.foodIcon,
          item.type === 'toxic' ? styles.toxicIcon : styles.safeIcon
        ]}>
          <Ionicons
            name={item.type === 'toxic' ? 'warning' : 'checkmark-circle'}
            size={24}
            color={item.type === 'toxic' ? colors.danger : colors.success}
          />
        </View>
        <View style={styles.foodInfo}>
          <Text style={styles.foodName}>{item.name}</Text>
          {item.type === 'safe' ? (
            <Text style={styles.foodServing}>{item.serving}</Text>
          ) : (
            <Text style={styles.foodDanger} numberOfLines={1}>{item.danger}</Text>
          )}
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </View>
      
      {item.type === 'safe' && item.benefits && (
        <View style={styles.benefitsContainer}>
          {item.benefits.slice(0, 2).map((benefit, idx) => (
            <View key={idx} style={styles.benefitTag}>
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
      )}
      
      {item.type === 'toxic' && item.severity && (
        <View style={[
          styles.severityBadge,
          { backgroundColor: item.severity === 'Critical' ? colors.danger : '#FF6B35' }
        ]}>
          <Text style={styles.severityText}>{item.severity}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Guide</Text>
        <Text style={styles.subtitle}>Know what's safe for your pet</Text>
      </View>

      <View style={styles.petTypeContainer}>
        <Text style={styles.petTypeLabel}>Select Pet Type:</Text>
        <View style={styles.petTypeButtons}>
          {PET_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.petTypeButton,
                selectedType === type.id && styles.petTypeButtonActive
              ]}
              onPress={() => setSelectedType(type.id)}
            >
              <Ionicons
                name={type.icon}
                size={20}
                color={selectedType === type.id ? colors.white : colors.text}
              />
              <Text style={[
                styles.petTypeText,
                selectedType === type.id && styles.petTypeTextActive
              ]}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search foods..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {!searchQuery && (
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'safe' && styles.tabActive]}
            onPress={() => setActiveTab('safe')}
          >
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={activeTab === 'safe' ? colors.success : colors.textSecondary}
            />
            <Text style={[styles.tabText, activeTab === 'safe' && styles.tabTextActive]}>
              Safe Foods
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'toxic' && styles.tabActive]}
            onPress={() => setActiveTab('toxic')}
          >
            <Ionicons
              name="warning"
              size={18}
              color={activeTab === 'toxic' ? colors.danger : colors.textSecondary}
            />
            <Text style={[styles.tabText, activeTab === 'toxic' && styles.tabTextActive]}>
              Toxic Foods
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={foods}
        renderItem={renderFoodItem}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={60} color={colors.textSecondary} />
            <Text style={styles.emptyStateText}>No foods found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.h1,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  petTypeContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  petTypeLabel: {
    ...typography.caption,
    color: colors.text,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  petTypeButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  petTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  petTypeButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  petTypeText: {
    color: colors.text,
    fontWeight: '500',
  },
  petTypeTextActive: {
    color: colors.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  tabActive: {
    backgroundColor: colors.surface,
    borderColor: activeTab => activeTab === 'safe' ? colors.success : colors.danger,
  },
  tabText: {
    color: colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  listContent: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  foodCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
  },
  toxicCard: {
    borderLeftColor: colors.danger,
  },
  foodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  safeIcon: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  toxicIcon: {
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    ...typography.h3,
    color: colors.text,
  },
  foodServing: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  foodDanger: {
    ...typography.caption,
    color: colors.danger,
    marginTop: spacing.xs,
  },
  benefitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    marginLeft: 60,
    gap: spacing.xs,
  },
  benefitTag: {
    backgroundColor: colors.background,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
  },
  benefitText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  severityBadge: {
    alignSelf: 'flex-start',
    marginLeft: 60,
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 4,
  },
  severityText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyStateText: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});

export default FoodGuideScreen;
