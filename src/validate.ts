import schema from "@anolilab/resume-schema/schema.json" with { type: "json" };
import { Ajv } from "ajv";
import addFormats from "ajv-formats";

const ajv = addFormats(
    new Ajv({
        allowUnionTypes: true,
    }),
);

export default ajv.compile(schema);
