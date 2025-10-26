import { CreateSubscriptionDto } from './create-subscription.dto';
declare const UpdateSubscriptionDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateSubscriptionDto, "tenantId">>>;
export declare class UpdateSubscriptionDto extends UpdateSubscriptionDto_base {
}
export {};
