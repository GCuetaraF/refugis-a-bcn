import { Refugi } from "@/types/refugi";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import {
  Accessibility,
  Building2,
  Clock3,
  Globe,
  Info,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react-native";
import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import RenderHtml from "react-native-render-html";

import ActionButton from "./action-button";
import FeatureChip from "./feature-chip";
import InfoRow from "./location-details-info-row";
import SectionCard from "./location-details-section-card";

type Props = {
  refugi: Refugi | null;
  onClose?: () => void;
};

const htmlTagsStyles = {
  body: {
    color: "#374151",
  },
  p: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
    marginBottom: 10,
  },
  li: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
  },
};

const LocationDetails = ({ refugi, onClose }: Props) => {
  const bottomSheetRef = useRef<BottomSheet>(null);

  const { width } = useWindowDimensions();

  const snapPoints = useMemo(() => ["20%", "55%", "92%"], []);

  useEffect(() => {
    if (refugi) {
      bottomSheetRef.current?.expand();
    }
  }, [refugi, bottomSheetRef.current]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.45}
        pressBehavior="close"
      />
    ),
    [],
  );

  const address = refugi?.location
    ? [
        refugi.location.address_name,
        refugi.location.street_number_1,
        refugi.location.street_number_2,
        refugi.location.neighborhood_name,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const openWebsite = () => {
    if (!refugi?.website) return;

    Linking.openURL(refugi.website);
  };

  const openMaps = () => {
    if (!refugi) return;

    const { lat, lon } = refugi.coords;

    const scheme = Platform.select({
      ios: `maps://?q=&ll=${lat},${lon}`,
      android: `geo:${lat},${lon}?q=${lat},${lon}`,
    });

    if (scheme) Linking.openURL(scheme);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onClose={onClose}
      handleIndicatorStyle={styles.handle}
      backgroundStyle={styles.sheet}
    >
      {!refugi ? (
        <></>
      ) : (
        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {refugi.image ? (
            <Image
              source={{ uri: refugi.image }}
              resizeMode="cover"
              style={styles.image}
            />
          ) : (
            <View style={styles.placeholder}>
              <Building2 size={48} color="#9CA3AF" />

              <Text style={styles.placeholderText}>
                No hi ha imatge disponible
              </Text>
            </View>
          )}

          <Text style={styles.title}>{refugi.name}</Text>

          <View style={styles.meta}>
            <InfoRow
              icon={<MapPin size={18} color="#6B7280" />}
              label={address}
            />

            <InfoRow
              icon={<Accessibility size={18} color="#6B7280" />}
              label={refugi.accessibility}
            />

            <InfoRow
              icon={<Building2 size={18} color="#6B7280" />}
              label={refugi.ownership}
            />

            <InfoRow
              icon={<Phone size={18} color={"#6B7280"} />}
              label={refugi.phone_number}
            />
          </View>

          <View style={styles.actions}>
            <ActionButton
              title="Navega"
              icon={<Navigation size={18} color="white" />}
              onPress={openMaps}
            />

            {refugi.website && (
              <ActionButton
                title="Pàgina web"
                variant="secondary"
                icon={<Globe size={18} color="#2563EB" />}
                onPress={openWebsite}
              />
            )}
          </View>

          {!!refugi.description && refugi.description !== "<p></p>" && (
            <SectionCard
              title="Informació"
              icon={<Info size={18} color="#2563EB" />}
            >
              <RenderHtml
                contentWidth={width}
                source={{ html: refugi.description }}
                tagsStyles={htmlTagsStyles}
              />
            </SectionCard>
          )}

          {!!refugi.timetable && refugi.timetable.length > 0 && (
            <SectionCard
              title="Horari"
              icon={<Clock3 size={18} color="#2563EB" />}
            >
              <View style={{ gap: 20 }}>
                {refugi.timetable.map((period) => (
                  <View key={period.period} style={styles.period}>
                    <Text style={styles.periodTitle}>{period.period}</Text>

                    {period.entries.map((entry, index) => (
                      <View
                        key={`${period.period}-${index}`}
                        style={[
                          styles.entry,
                          index === period.entries.length - 1 &&
                            styles.lastEntry,
                        ]}
                      >
                        <Text style={styles.day}>{entry.days}</Text>

                        <Text style={styles.hours}>{entry.hours}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            </SectionCard>
          )}

          {!!refugi.features?.length && (
            <SectionCard
              title="Característiques"
              icon={<Sparkles size={18} color="#2563EB" />}
            >
              <View style={styles.featureContainer}>
                {refugi.features.map((feature) => (
                  <FeatureChip key={feature} label={feature} />
                ))}
              </View>
            </SectionCard>
          )}
        </BottomSheetScrollView>
      )}
    </BottomSheet>
  );
};

LocationDetails.displayName = "LocationDetails";

export default LocationDetails;

const styles = StyleSheet.create({
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: "#FFFFFF",
  },

  handle: {
    width: 42,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#D1D5DB",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 48,
    gap: 24,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  emptyText: {
    fontSize: 16,
    color: "#6B7280",
  },

  image: {
    width: "100%",
    height: 240,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },

  placeholder: {
    width: "100%",
    height: 240,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  placeholderText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#9CA3AF",
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 36,
  },

  meta: {
    gap: 12,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
  },

  body: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
  },

  featureContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  html: {
    color: "#374151",
    fontSize: 16,
    lineHeight: 24,
  },

  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 18,
    gap: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  cardIcon: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },

  cardContent: {
    gap: 10,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  infoIcon: {
    width: 22,
    alignItems: "center",
  },

  infoText: {
    flex: 1,
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 22,
  },

  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  actionButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  actionButtonPrimary: {
    backgroundColor: "#2563EB",
  },

  actionButtonSecondary: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  actionButtonPrimaryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  actionButtonSecondaryText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "600",
  },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },

  chipText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1E3A8A",
  },
  period: {
    gap: 4,
  },

  periodTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  entry: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },

  day: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: "#374151",
    lineHeight: 22,
  },

  hours: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    lineHeight: 22,
    textAlign: "right",
  },

  lastEntry: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
});
