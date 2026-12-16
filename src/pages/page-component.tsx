import Text from "../components/text";
import TrashIcon from "../assets/icons/Trash.svg?react";
import Icon from "../components/icon";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";
import Card from "../components/card";
import Container from "../components/container";
import Skeleton from "../components/skeleton";
import UserSquareIcon from "../assets/icons/UserSquare.svg?react";

export default function PageComponent() {
  return (
    <Container>
      <div className="flex flex-col gap-6">
        <Text variant="body-md">
          <h1>Hello World</h1>
        </Text>
        <Text variant="body-md-bold">
          <h1>Hello World</h1>
        </Text>
        <Text variant="body-sm-bold">
          <h1>Hello World</h1>
        </Text>
        <Icon svg={TrashIcon} className="fill-green-base" />
        <div className="flex gap-2">
          <Button>Text Button</Button>
          <Button handling>Text Button</Button>
          <Button variant="primary" disabled>
            Text Button
          </Button>
        </div>
        <div className="flex gap-2">
          <ButtonIcon variant="primary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="secondary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} loading />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} handling />
        </div>
        <div className="flex flex-col gap-2 max-w-sm">
          <InputText size="md" icon={UserSquareIcon} />
          <InputText
            size="md"
            icon={UserSquareIcon}
            placeholder="Nome"
          />
          <InputText size="md" disabled placeholder="Disabled" />
        </div>
        <div className="flex gap-2">
          <Card size="md">
            <h1>Hello World</h1>
          </Card>
        </div>
        <div className="flex gap-2">
          <Skeleton rounded="lg" className="h-6" />
          <Skeleton rounded="sm" className="h-6" />
          <Skeleton rounded="full" className="h-6" />
          <Skeleton className="w-96 h-6" />
        </div>
      </div>
    </Container>
  );
}
