import Text from "../components/text";
import TrashIcon from "../assets/icons/trash.svg?react";
import SpinnerIcon from "../assets/icons/spinner.svg?react";
import PlusIcon from "../assets/icons/plus.svg?react";
import Icon from "../components/icon";
import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";
import InputCheckbox from "../components/input-checkbox";
import Card from "../components/card";
import Container from "../components/container";
import Skeleton from "../components/skeleton";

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
        <Icon svg={SpinnerIcon} animate />
        <div className="flex gap-2">
          <Badge variant="primary" size="sm">
            Primary
          </Badge>
          <Badge variant="secondary" size="sm">
            Secondary
          </Badge>
          <Badge loading>loading</Badge>
        </div>
        <div className="flex gap-2">
          <Button icon={PlusIcon}>Text Button</Button>
          <Button icon={PlusIcon} handling>Text Button</Button>
        </div>
        <div className="flex gap-2">
          <ButtonIcon variant="primary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="secondary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} loading />
          <ButtonIcon variant="tertiary" size="sm" icon={TrashIcon} handling />
        </div>
        <div className="flex gap-2">
          <InputText size="md" />
          <InputText size="md" disabled />
        </div>
        <div className="flex gap-2">
          <InputCheckbox size="md" />
          <InputCheckbox size="md" disabled />
          <InputCheckbox size="md" loading />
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
