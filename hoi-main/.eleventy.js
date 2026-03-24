const filters = require('./_utils/filters');

module.exports = function (eleventyConfig) {
  filters(eleventyConfig);

  eleventyConfig.addPassthroughCopy({ "static": "static" });

  return {
    dir: {
      input: "site",
      includes: "_views",
      output: "public",
    },
    templateFormats: ["html", "md", "njk", "liquid", "11ty.js"],
    htmlTemplateEngine: "liquid",
    markdownTemplateEngine: "liquid",
  };
};
