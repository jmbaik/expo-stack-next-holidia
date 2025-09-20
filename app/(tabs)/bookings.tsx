import { FlatList, View } from 'react-native';
import BookingItem from '~/components/bookings/booking-item';
import Container from '~/components/Container';
import Header from '~/components/Header';
import { BOOKINGS } from '~/core/constants/data';

const Bookings = () => {
  return (
    <Container>
      <Header title="Bookings" />
      <FlatList
        data={BOOKINGS}
        renderItem={({ item }) => <BookingItem booking={item} />}
        keyExtractor={(item) => item.id}
        className="h-full"
        ItemSeparatorComponent={() => <View className="h-4"></View>}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
};

export default Bookings;
