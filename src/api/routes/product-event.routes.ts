import { Router } from "express";
import { authenticateUser } from "../../middleware";
import * as handler from "../handlers/product-event.handler";

const router = Router();

router.post("/", authenticateUser, handler.postCreateProductEventHandler);
router.post("/:id/save-txhash", authenticateUser, handler.postSaveTxHashHandler);

export default router;