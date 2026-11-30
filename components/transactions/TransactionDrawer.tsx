"use client";

import clsx from "clsx";
import Link from "next/link";
import { useDisputes, useMerchantMap } from "@/hooks/queries";
import type { Transaction } from "@/lib/data";
import { Drawer } from "@/components/ui/Drawer";
import { Icon } from "@/components/ui/Icon";
import ui from "@/components/ui/ui.module.css";
import { TransactionDetail } from "./TransactionDetail";

interface TransactionDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionDrawer({ transaction, onClose }: TransactionDrawerProps) {
  const { map: merchants } = useMerchantMap();
  const { data: disputes = [] } = useDisputes();
  const dispute = transaction ? disputes.find((item) => item.transactionId === transaction.id) : undefined;

  return (
    <Drawer
      open={Boolean(transaction)}
      onClose={onClose}
      title="Transaction details"
      footer={
        transaction ? (
          <>
            <button type="button" className={clsx(ui.button, ui.buttonSecondary)} onClick={onClose}>
              Close
            </button>
            <Link href={`/merchants/${transaction.merchantId}`} className={ui.button}>
              Open merchant
              <Icon name="arrowRight" size={15} />
            </Link>
          </>
        ) : null
      }
    >
      {transaction ? (
        <TransactionDetail
          transaction={transaction}
          merchant={merchants.get(transaction.merchantId)}
          dispute={dispute}
        />
      ) : null}
    </Drawer>
  );
}
