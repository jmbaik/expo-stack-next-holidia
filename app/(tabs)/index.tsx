import { FlatList } from 'react-native';
import Card from '~/components/Card';
import Container from '~/components/Container';
import Discovery from '~/components/home/discovery';
import MainHeader from '~/components/home/main-header';

import { PROPERTIES } from '~/core/constants/data';

export default function Home() {
  return (
    <Container>
      <MainHeader />
      <FlatList
        data={PROPERTIES}
        ListHeaderComponent={() => <Discovery properties={PROPERTIES} />}
        renderItem={({ item }) => {
          return <Card property={item} />;
        }}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
}
