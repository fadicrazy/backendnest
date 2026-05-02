"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarSchema = exports.Car = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Car = class Car {
    name;
    brand;
    pricePerDay;
    category;
    images;
    isAvailable;
    rating;
    totalReviews;
    description;
    specs;
    color;
    totalBookings;
};
exports.Car = Car;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Car.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Car.prototype, "brand", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], Car.prototype, "pricePerDay", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        required: true,
        enum: ['Sedan', 'SUV', 'Sports', 'Luxury', 'Electric', 'Convertible', 'Truck'],
    }),
    __metadata("design:type", String)
], Car.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], Car.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Car.prototype, "isAvailable", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, max: 5, default: 4.5 }),
    __metadata("design:type", Number)
], Car.prototype, "rating", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Car.prototype, "totalReviews", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Car.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Car.prototype, "specs", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '#3B82F6' }),
    __metadata("design:type", String)
], Car.prototype, "color", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Car.prototype, "totalBookings", void 0);
exports.Car = Car = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Car);
exports.CarSchema = mongoose_1.SchemaFactory.createForClass(Car);
exports.CarSchema.index({ name: 'text', brand: 'text', description: 'text' });
//# sourceMappingURL=car.schema.js.map