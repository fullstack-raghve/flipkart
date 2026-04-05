"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateHeroBannerDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_hero_banner_dto_1 = require("./create-hero-banner.dto");
class UpdateHeroBannerDto extends (0, swagger_1.PartialType)(create_hero_banner_dto_1.CreateHeroBannerDto) {
}
exports.UpdateHeroBannerDto = UpdateHeroBannerDto;
//# sourceMappingURL=update-hero-banner.dto.js.map