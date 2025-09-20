import { ResponsiveGrid } from 'react-native-flexible-grid';
import Container from '~/components/Container';
import Card from '~/components/favorite/card';
import Header from '~/components/Header';
import { PROPERTIES } from '~/core/constants/data';

const Favorite = () => {
  return (
    <Container>
      <Header title="Favorite" />
      <ResponsiveGrid
        data={PROPERTIES}
        keyExtractor={(item: Property) => item.id}
        renderItem={({ item }) => <Card property={item} />}
        maxItemsPerColumn={2}
        itemUnitHeight={256}
      />
    </Container>
  );
};

export default Favorite;
