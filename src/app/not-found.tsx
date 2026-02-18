import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function EmptyInputGroup() {
  return (
    <Empty className="mt-40">
      <EmptyHeader>
        <EmptyTitle>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist,
        </EmptyDescription>
        <EmptyDescription>just like our products.</EmptyDescription>
      </EmptyHeader>
      {/* <EmptyContent></EmptyContent> */}
    </Empty>
  );
}
