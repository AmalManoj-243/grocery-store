import React, { useCallback, useState } from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { RoundedScrollContainer, SafeAreaView } from '@components/containers';
import { useFocusEffect } from '@react-navigation/native';
import { NavigationHeader } from '@components/Header';
import { DetailField } from '@components/common/Detail';
import { COLORS } from '@constants/theme';
import { formatDateTime } from '@utils/common/date';
import { showToastMessage } from '@components/Toast';
import { fetchCustomerVisitDetailsOdoo } from '@api/services/generalApi';

const VisitDetails = ({ navigation, route }) => {
  const initialDetails = route?.params?.visitDetails;
  const visitId = route?.params?.visitId || initialDetails?.id;
  const [details, setDetails] = useState(initialDetails || {});

  const fetchDetails = async () => {
    try {
      const updatedDetails = await fetchCustomerVisitDetailsOdoo(visitId);
      if (updatedDetails) {
        setDetails(updatedDetails);
      }
    } catch (error) {
      console.error('Error fetching visit details:', error);
      showToastMessage('Failed to fetch visit details');
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (visitId) {
        fetchDetails();
      }
    }, [visitId])
  );

  const handleMapIconPress = () => {
    if (details?.longitude && details?.latitude) {
      navigation.navigate('MapViewScreen', { latitude: details.latitude, longitude: details.longitude });
    } else {
      showToastMessage('The visit does not have location details');
    }
  };

  return (
    <SafeAreaView>
      <NavigationHeader
        title="Customer Visits Details"
        onBackPress={() => navigation.goBack()}
        logo={false}
      />
      <RoundedScrollContainer>
        <TouchableOpacity onPress={handleMapIconPress} activeOpacity={0.7}>
          <Image
            style={{ alignSelf: 'flex-end', height: 35, width: 30, tintColor: COLORS.orange, marginBottom: 15 }}
            source={require('@assets/icons/common/map_icon.png')}
          />
        </TouchableOpacity>
        <DetailField label="Date & Time" value={formatDateTime(details?.date_time)} />
        <DetailField label="Employee Name" value={details?.employee?.name?.trim() || '-'} multiline />
        <DetailField label="Customer Name" value={details?.customer?.name?.trim() || '-'} multiline />
        <DetailField label="Location" value={details?.location_name || '-'} />
        <DetailField label="Visit Purpose" value={details?.purpose?.name || '-'} />
        <DetailField label="Remarks" value={details?.remarks || '-'} multiline numberOfLines={5} textAlignVertical={'top'} />
      </RoundedScrollContainer>
    </SafeAreaView>
  );
};

export default VisitDetails;
