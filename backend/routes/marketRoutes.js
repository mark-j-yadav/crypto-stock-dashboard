// backend/routes/marketRoutes.js

import express from "express";
import { getMarketData } from "../controllers/marketController.js";
import { getChartData } from "../controllers/chartController.js";

const router = express.Router();

router.get("/", getMarketData);
router.get("/chart", getChartData);

export default router;