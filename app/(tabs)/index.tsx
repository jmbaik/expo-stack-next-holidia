import { FlatList } from 'react-native';
import Card from '~/components/Card';
import Container from '~/components/Container';

import Text from '~/components/Text';
import { PROPERTIES } from '~/core/constants/data';

export default function Home() {
  return (
    <Container>
      <Text variant="title">Home</Text>
      <FlatList
        data={PROPERTIES}
        renderItem={({ item }) => {
          return <Card property={item} />;
        }}
        keyExtractor={(item) => item.id}
      />
    </Container>
  );
}
